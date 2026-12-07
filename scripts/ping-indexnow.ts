import fs from "node:fs";
import path from "node:path";

const INDEXNOW_KEY = "c4f9b7e2a81d4c3f9e5a6b1d2c8f7a4e";
const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://us-service-directory.pages.dev"
).replace(/\/$/, "");

const TRACKER_PATH = path.join(process.cwd(), "data", "indexnow-submitted.json");

function parseArgs() {
  const args = process.argv.slice(2);
  const get = (flag: string) => {
    const i = args.indexOf(flag);
    return i !== -1 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : undefined;
  };
  return {
    batch: Number(get("--batch") ?? 100), // default: 100 URLs per run (use --all for everything)
    all: args.includes("--all"),
    dryRun: args.includes("--dry-run"),
    fromLiveSitemap: args.includes("--live"),
  };
}

async function loadSitemapUrls(fromLive: boolean): Promise<string[]> {
  let xml = "";
  const localPath = path.join(process.cwd(), "out", "sitemap.xml");

  if (!fromLive && fs.existsSync(localPath)) {
    xml = fs.readFileSync(localPath, "utf-8");
  } else {
    const liveUrl = `${SITE_URL}/sitemap.xml`;
    console.log(`Fetching live sitemap: ${liveUrl}`);
    const res = await fetch(liveUrl);
    if (!res.ok) throw new Error(`Failed to fetch ${liveUrl}: HTTP ${res.status}`);
    xml = await res.text();
  }

  const urls = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g)).map((m) => m[1]);
  // Priority order: core hubs & calculators -> symptom guides -> states -> city pages -> city x service
  return urls.sort((a, b) => {
    const depth = (u: string) => {
      const p = new URL(u).pathname.replace(/^\/|\/$/g, "");
      if (!p) return 0;
      if (p.startsWith("calculators")) return 1;
      if (p.startsWith("plumbing/services")) return 2;
      return 2 + p.split("/").length;
    };
    return depth(a) - depth(b);
  });
}

async function main() {
  const opts = parseArgs();
  const allUrls = await loadSitemapUrls(opts.fromLiveSitemap);

  let submitted: string[] = [];
  if (fs.existsSync(TRACKER_PATH)) {
    submitted = JSON.parse(fs.readFileSync(TRACKER_PATH, "utf-8")) as string[];
  }
  const submittedSet = new Set(submitted);
  const remaining = allUrls.filter((u) => !submittedSet.has(u));

  if (remaining.length === 0) {
    console.log(`All ${allUrls.length} URLs have already been submitted to IndexNow!`);
    return;
  }

  const nextBatch = opts.all ? remaining : remaining.slice(0, Math.max(1, opts.batch));
  const host = new URL(SITE_URL).host;

  console.log(
    `Total sitemap URLs: ${allUrls.length} | Already sent: ${submittedSet.size} | Remaining: ${remaining.length}`
  );
  console.log(`Selected batch (${nextBatch.length} URLs) for ${host}:`);
  console.log(`  First: ${nextBatch[0]}`);
  console.log(`  Last:  ${nextBatch[nextBatch.length - 1]}`);

  if (opts.dryRun) {
    console.log("[DRY RUN] Skipping POST to IndexNow.");
    return;
  }

  const res = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: INDEXNOW_KEY,
      keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
      urlList: nextBatch,
    }),
  });

  console.log(`IndexNow response: HTTP ${res.status} ${res.statusText}`);
  if (!res.ok) {
    console.error(await res.text());
    process.exit(1);
  }

  for (const u of nextBatch) submittedSet.add(u);
  fs.mkdirSync(path.dirname(TRACKER_PATH), { recursive: true });
  fs.writeFileSync(TRACKER_PATH, JSON.stringify(Array.from(submittedSet), null, 2), "utf-8");

  console.log(
    `Success! Submitted ${nextBatch.length} URLs. Progress: ${submittedSet.size}/${allUrls.length} (${allUrls.length - submittedSet.size} left).`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
