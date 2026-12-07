import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "out");
const JWT_PATH = process.argv[2];
const MANIFEST_OUT = process.argv[3];

if (!JWT_PATH || !MANIFEST_OUT) {
  console.error("Usage: tsx scripts/upload-cf-pages.ts <jwt-path> <manifest-out-path>");
  process.exit(1);
}

const JWT = fs.readFileSync(JWT_PATH, "utf-8").trim();

const MIME: Record<string, string> = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".mjs": "application/javascript",
  ".json": "application/json",
  ".txt": "text/plain",
  ".xml": "application/xml",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".map": "application/json",
};

interface AssetFile {
  relPath: string; // e.g. "/index.html"
  fullPath: string;
  ext: string;
  contentType: string;
  size: number;
  hash: string;
}

function walk(dir: string, base = ""): AssetFile[] {
  const out: AssetFile[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    const relPath = `${base}/${entry.name}`;
    if (entry.isDirectory()) {
      out.push(...walk(fullPath, relPath));
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      const buf = fs.readFileSync(fullPath);
      const b64 = buf.toString("base64");
      const hash = crypto
        .createHash("sha256")
        .update(b64 + ext.slice(1))
        .digest("hex")
        .slice(0, 32);
      out.push({
        relPath,
        fullPath,
        ext,
        contentType: MIME[ext] ?? "application/octet-stream",
        size: buf.length,
        hash,
      });
    }
  }
  return out;
}

async function cfFetch(urlPath: string, body: unknown, retries = 3): Promise<any> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await fetch(`https://api.cloudflare.com/client/v4${urlPath}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${JWT}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      const json = await res.json();
      if (res.ok && json.success) return json.result;
      const errMsg = JSON.stringify(json.errors ?? json);
      if (res.status === 401 || res.status === 403) {
        throw new Error(`Auth error (${res.status}): ${errMsg}`);
      }
      if (attempt === retries) throw new Error(`HTTP ${res.status}: ${errMsg}`);
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    } catch (err) {
      if (attempt === retries) throw err;
      await new Promise((r) => setTimeout(r, 1500 * attempt));
    }
  }
}

async function main() {
  console.log(`Scanning and hashing files in ${OUT_DIR}...`);
  const files = walk(OUT_DIR);
  console.log(`Hashed ${files.length} files.`);

  const manifest: Record<string, string> = {};
  const byHash = new Map<string, AssetFile>();
  for (const f of files) {
    manifest[f.relPath] = f.hash;
    if (!byHash.has(f.hash)) byHash.set(f.hash, f);
  }
  fs.writeFileSync(MANIFEST_OUT, JSON.stringify(manifest), "utf-8");
  console.log(`Wrote manifest (${Object.keys(manifest).length} paths, ${byHash.size} unique hashes) to ${MANIFEST_OUT}`);

  // 1. Check missing hashes in chunks of 4000
  const allHashes = Array.from(byHash.keys());
  const missingSet = new Set<string>();
  for (let i = 0; i < allHashes.length; i += 4000) {
    const chunk = allHashes.slice(i, i + 4000);
    const missing: string[] = await cfFetch("/pages/assets/check-missing", { hashes: chunk });
    for (const h of missing) missingSet.add(h);
  }
  console.log(`Missing assets to upload: ${missingSet.size} / ${allHashes.length}`);

  // 2. Group missing files into batches (max 15MB base64 payload or 250 files per batch)
  const missingFiles = Array.from(missingSet).map((h) => byHash.get(h)!);
  const batches: AssetFile[][] = [];
  let current: AssetFile[] = [];
  let currentBytes = 0;
  const MAX_BATCH_BYTES = 15 * 1024 * 1024; // ~15MB raw -> ~20MB base64 JSON
  const MAX_BATCH_COUNT = 250;

  for (const f of missingFiles) {
    if (current.length > 0 && (currentBytes + f.size > MAX_BATCH_BYTES || current.length >= MAX_BATCH_COUNT)) {
      batches.push(current);
      current = [];
      currentBytes = 0;
    }
    current.push(f);
    currentBytes += f.size;
  }
  if (current.length > 0) batches.push(current);

  console.log(`Uploading in ${batches.length} batches (concurrency: 2)...`);
  let completedBatches = 0;
  let uploadedFiles = 0;
  let cursor = 0;

  const workers = Array.from({ length: Math.min(2, batches.length) }, async () => {
    while (cursor < batches.length) {
      const idx = cursor++;
      const batch = batches[idx];
      const payload = batch.map((f) => ({
        key: f.hash,
        value: fs.readFileSync(f.fullPath).toString("base64"),
        metadata: { contentType: f.contentType },
        base64: true,
      }));
      await cfFetch("/pages/assets/upload", payload, 6);
      completedBatches++;
      uploadedFiles += batch.length;
      if (completedBatches % 5 === 0 || completedBatches === batches.length) {
        console.log(`  Uploaded ${completedBatches}/${batches.length} batches (${uploadedFiles}/${missingFiles.length} files)`);
      }
      await new Promise((r) => setTimeout(r, 400));
    }
  });
  await Promise.all(workers);

  // 3. Upsert hashes in chunks of 4000
  console.log("Upserting asset hashes...");
  for (let i = 0; i < allHashes.length; i += 4000) {
    const chunk = allHashes.slice(i, i + 4000);
    await cfFetch("/pages/assets/upsert-hashes", { hashes: chunk });
  }
  console.log("All assets uploaded and upserted successfully!");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
