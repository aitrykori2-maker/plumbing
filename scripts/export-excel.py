#!/usr/bin/env python3
"""
Export the verified, deduplicated US Plumbing Companies database into a clean,
multi-sheet Microsoft Excel (.xlsx) workbook organized by State -> City -> Rank.

Zero external Python dependencies (uses stdlib json, zipfile, xml).
Output: exports/US_Plumbing_Companies_By_City.xlsx
"""

from __future__ import annotations

import datetime as dt
import json
import os
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
LISTINGS_DIR = ROOT / "data" / "listings" / "plumbing"
INDEX_PATH = LISTINGS_DIR / "_index.json"
OUT_DIR = ROOT / "exports"
OUT_FILE = OUT_DIR / "US_Plumbing_Companies_By_City.xlsx"
SITE_URL = "https://plumbingcompanies.online"

MIN_INDEXABLE_LISTINGS = 3
CTRL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")
ZIP_RE = re.compile(r"\b(\d{5})(?:-\d{4})?\b")


def clean_str(val: object) -> str:
    if val is None:
        return ""
    s = str(val).strip()
    s = CTRL_CHARS_RE.sub("", s)
    s = re.sub(r"\s+", " ", s)
    return s


def extract_zip(address: str) -> str:
    m = ZIP_RE.search(address)
    return m.group(1) if m else ""


def col_letter(idx: int) -> str:
    """1-based column index -> Excel column letters (1 -> A, 27 -> AA)."""
    out = []
    while idx > 0:
        idx, rem = divmod(idx - 1, 26)
        out.append(chr(65 + rem))
    return "".join(reversed(out))


class SharedStrings:
    def __init__(self) -> None:
        self.map: dict[str, int] = {}
        self.items: list[str] = []
        self.total_refs = 0

    def add(self, text: str) -> int:
        self.total_refs += 1
        idx = self.map.get(text)
        if idx is None:
            idx = len(self.items)
            self.map[text] = idx
            self.items.append(text)
        return idx

    def to_xml(self) -> str:
        parts = [
            '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
            f'<sst xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
            f'count="{self.total_refs}" uniqueCount="{len(self.items)}">',
        ]
        for s in self.items:
            esc = escape(s)
            if s != s.strip() or "\n" in s:
                parts.append(f'<si><t xml:space="preserve">{esc}</t></si>')
            else:
                parts.append(f"<si><t>{esc}</t></si>")
        parts.append("</sst>")
        return "".join(parts)


def build_sheet_xml(
    headers: list[str],
    rows: list[list[object]],
    col_widths: list[float],
    sst: SharedStrings,
    tab_selected: bool = False,
) -> str:
    num_cols = len(headers)
    num_rows = len(rows) + 1
    last_col = col_letter(num_cols)
    dim_ref = f"A1:{last_col}{num_rows}"

    parts: list[str] = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">',
        f'<dimension ref="{dim_ref}"/>',
        "<sheetViews>",
        f'<sheetView{" tabSelected=\"1\"" if tab_selected else ""} workbookViewId="0">',
        '<pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/>',
        '<selection pane="bottomLeft" activeCell="A2" sqref="A2"/>',
        "</sheetView>",
        "</sheetViews>",
        '<sheetFormatPr defaultRowHeight="18"/>',
        "<cols>",
    ]

    for i, w in enumerate(col_widths, start=1):
        parts.append(f'<col min="{i}" max="{i}" width="{w:.1f}" customWidth="1"/>')
    parts.append("</cols>")
    parts.append("<sheetData>")

    # Header row (style 1 = bold white on blue)
    parts.append('<row r="1" ht="24" customHeight="1">')
    for c_idx, h in enumerate(headers, start=1):
        ref = f"{col_letter(c_idx)}1"
        s_idx = sst.add(h)
        parts.append(f'<c r="{ref}" t="s" s="1"><v>{s_idx}</v></c>')
    parts.append("</row>")

    # Data rows
    for r_offset, row in enumerate(rows, start=2):
        row_cells = [f'<row r="{r_offset}">']
        for c_idx, val in enumerate(row, start=1):
            if val is None or val == "":
                continue
            ref = f"{col_letter(c_idx)}{r_offset}"
            if isinstance(val, bool):
                row_cells.append(f'<c r="{ref}" t="b"><v>{1 if val else 0}</v></c>')
            elif isinstance(val, (int, float)):
                row_cells.append(f'<c r="{ref}"><v>{val}</v></c>')
            else:
                s_idx = sst.add(str(val))
                row_cells.append(f'<c r="{ref}" t="s"><v>{s_idx}</v></c>')
        row_cells.append("</row>")
        parts.append("".join(row_cells))

    parts.append("</sheetData>")
    parts.append(f'<autoFilter ref="{dim_ref}"/>')
    parts.append("</worksheet>")
    return "".join(parts)


def build_styles_xml() -> str:
    return (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main">'
        '<fonts count="2">'
        '<font><sz val="11"/><color theme="1"/><name val="Calibri"/><family val="2"/></font>'
        '<font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/><family val="2"/></font>'
        "</fonts>"
        '<fills count="3">'
        '<fill><patternFill patternType="none"/></fill>'
        '<fill><patternFill patternType="gray125"/></fill>'
        '<fill><patternFill patternType="solid"><fgColor rgb="FF1D4ED8"/><bgColor indexed="64"/></patternFill></fill>'
        "</fills>"
        '<borders count="1">'
        "<border><left/><right/><top/><bottom/><diagonal/></border>"
        "</borders>"
        '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>'
        '<cellXfs count="2">'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/>'
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1">'
        '<alignment vertical="center" wrapText="0"/>'
        "</xf>"
        "</cellXfs>"
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
        "</styleSheet>"
    )


def write_xlsx(
    path: Path,
    sheets: list[tuple[str, list[str], list[list[object]], list[float]]],
) -> None:
    sst = SharedStrings()
    sheet_xmls: list[tuple[str, str]] = []
    for idx, (name, headers, rows, widths) in enumerate(sheets):
        xml_str = build_sheet_xml(headers, rows, widths, sst, tab_selected=(idx == 0))
        sheet_xmls.append((name, xml_str))

    now_iso = dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")

    content_types = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">',
        '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>',
        '<Default Extension="xml" ContentType="application/xml"/>',
        '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>',
        '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>',
        '<Override PartName="/xl/sharedStrings.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sharedStrings+xml"/>',
        '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>',
        '<Override PartName="/docProps/app.xml" ContentType="application/vnd.openxmlformats-officedocument.extended-properties+xml"/>',
    ]
    for i in range(1, len(sheet_xmls) + 1):
        content_types.append(
            f'<Override PartName="/xl/worksheets/sheet{i}.xml" '
            f'ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'
        )
    content_types.append("</Types>")

    root_rels = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
        '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/>'
        '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'
        '<Relationship Id="rId3" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/extended-properties" Target="docProps/app.xml"/>'
        "</Relationships>"
    )

    wb_sheets = []
    wb_rels = [
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>',
        '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">',
    ]
    for i, (name, _) in enumerate(sheet_xmls, start=1):
        wb_sheets.append(f'<sheet name="{escape(name)}" sheetId="{i}" r:id="rId{i}"/>')
        wb_rels.append(
            f'<Relationship Id="rId{i}" '
            f'Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" '
            f'Target="worksheets/sheet{i}.xml"/>'
        )
    styles_rid = len(sheet_xmls) + 1
    sst_rid = len(sheet_xmls) + 2
    wb_rels.append(
        f'<Relationship Id="rId{styles_rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
    )
    wb_rels.append(
        f'<Relationship Id="rId{sst_rid}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/sharedStrings" Target="sharedStrings.xml"/>'
    )
    wb_rels.append("</Relationships>")

    workbook_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" '
        'xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
        "<sheets>"
        + "".join(wb_sheets)
        + "</sheets></workbook>"
    )

    core_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" '
        'xmlns:dc="http://purl.org/dc/elements/1.1/" '
        'xmlns:dcterms="http://purl.org/dc/terms/" '
        'xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">'
        "<dc:title>US Plumbing Companies Database (By City)</dc:title>"
        "<dc:creator>PlumbingCompanies.online</dc:creator>"
        f'<dcterms:created xsi:type="dcterms:W3CDTF">{now_iso}</dcterms:created>'
        f'<dcterms:modified xsi:type="dcterms:W3CDTF">{now_iso}</dcterms:modified>'
        "</cp:coreProperties>"
    )

    app_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">'
        "<Application>PlumbingCompanies.online Exporter</Application>"
        "</Properties>"
    )

    path.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        zf.writestr("[Content_Types].xml", "".join(content_types))
        zf.writestr("_rels/.rels", root_rels)
        zf.writestr("docProps/core.xml", core_xml)
        zf.writestr("docProps/app.xml", app_xml)
        zf.writestr("xl/workbook.xml", workbook_xml)
        zf.writestr("xl/_rels/workbook.xml.rels", "".join(wb_rels))
        zf.writestr("xl/styles.xml", build_styles_xml())
        zf.writestr("xl/sharedStrings.xml", sst.to_xml())
        for i, (_, xml_str) in enumerate(sheet_xmls, start=1):
            zf.writestr(f"xl/worksheets/sheet{i}.xml", xml_str)


def main() -> None:
    index = json.loads(INDEX_PATH.read_text(encoding="utf-8"))
    city_entries = [
        e for e in index["cities"].values() if e.get("count", 0) >= MIN_INDEXABLE_LISTINGS
    ]
    # Sort cleanly: State Name -> City Name
    city_entries.sort(key=lambda e: (e["stateName"].lower(), e["cityName"].lower()))

    company_rows: list[list[object]] = []
    city_summary_rows: list[list[object]] = []
    state_agg: dict[str, dict[str, object]] = {}

    seen_ids: set[str] = set()
    dup_skipped = 0

    for entry in city_entries:
        sc_lower = entry["stateCode"].lower()
        city_slug = entry["citySlug"]
        city_file = LISTINGS_DIR / sc_lower / f"{city_slug}.json"
        if not city_file.exists():
            continue

        data = json.loads(city_file.read_text(encoding="utf-8"))
        c = data["city"]
        state_name = clean_str(c["state"])
        state_code = clean_str(c["stateCode"])
        state_slug = clean_str(c["stateSlug"])
        city_name = clean_str(c["city"])
        county = clean_str(c.get("county"))
        population = int(c.get("population") or 0)
        city_url = f"{SITE_URL}/plumbing/{state_slug}/{city_slug}/"

        businesses = sorted(data.get("businesses", []), key=lambda b: b.get("rank", 9999))

        city_unique = 0
        city_phone = 0
        city_email = 0
        city_web = 0
        city_hours = 0

        for b in businesses:
            bid = clean_str(b.get("id"))
            if bid and bid in seen_ids:
                dup_skipped += 1
                continue
            if bid:
                seen_ids.add(bid)

            city_unique += 1
            phone = clean_str(b.get("phone"))
            email = clean_str(b.get("email"))
            website = clean_str(b.get("website"))
            address = clean_str(b.get("address"))
            hours = clean_str(b.get("openingHours"))
            zip_code = extract_zip(address)
            cats = b.get("categories") or []
            primary_cat = clean_str(cats[0]).replace("_", " ").title() if cats else "Plumbing"
            lat = b.get("lat")
            lon = b.get("lon")
            rank = int(b.get("rank") or city_unique)

            if phone:
                city_phone += 1
            if email:
                city_email += 1
            if website:
                city_web += 1
            if hours:
                city_hours += 1

            company_rows.append(
                [
                    state_name,
                    state_code,
                    city_name,
                    county,
                    rank,
                    clean_str(b.get("name")),
                    phone,
                    email,
                    website,
                    address,
                    zip_code,
                    hours,
                    primary_cat,
                    round(float(lat), 5) if lat is not None else "",
                    round(float(lon), 5) if lon is not None else "",
                    clean_str(b.get("source")),
                    city_url,
                ]
            )

        city_summary_rows.append(
            [
                state_name,
                state_code,
                city_name,
                county,
                population,
                city_unique,
                city_phone,
                city_email,
                city_web,
                city_hours,
                city_url,
            ]
        )

        st = state_agg.setdefault(
            state_code,
            {
                "state": state_name,
                "code": state_code,
                "slug": state_slug,
                "cities": 0,
                "companies": 0,
                "phone": 0,
                "email": 0,
                "web": 0,
            },
        )
        st["cities"] = int(st["cities"]) + 1
        st["companies"] = int(st["companies"]) + city_unique
        st["phone"] = int(st["phone"]) + city_phone
        st["email"] = int(st["email"]) + city_email
        st["web"] = int(st["web"]) + city_web

    state_summary_rows: list[list[object]] = []
    for st in sorted(state_agg.values(), key=lambda x: str(x["state"]).lower()):
        state_summary_rows.append(
            [
                st["state"],
                st["code"],
                st["cities"],
                st["companies"],
                st["phone"],
                st["email"],
                st["web"],
                f"{SITE_URL}/plumbing/{st['slug']}/",
            ]
        )

    sheets = [
        (
            "All Companies (By City)",
            [
                "State",
                "State Code",
                "City",
                "County",
                "City Rank",
                "Company Name",
                "Phone",
                "Email",
                "Website",
                "Street Address",
                "ZIP Code",
                "Opening Hours",
                "Category",
                "Latitude",
                "Longitude",
                "Data Source",
                "City Directory URL",
            ],
            company_rows,
            [16, 11, 20, 18, 10, 36, 17, 28, 34, 42, 11, 24, 22, 11, 12, 15, 48],
        ),
        (
            "City Summary",
            [
                "State",
                "State Code",
                "City",
                "County",
                "Population",
                "Total Companies",
                "With Phone",
                "With Email",
                "With Website",
                "With Hours",
                "City Directory URL",
            ],
            city_summary_rows,
            [16, 11, 22, 18, 13, 16, 12, 12, 14, 12, 50],
        ),
        (
            "State Summary",
            [
                "State",
                "State Code",
                "Cities Covered",
                "Total Companies",
                "With Phone",
                "With Email",
                "With Website",
                "State Directory URL",
            ],
            state_summary_rows,
            [20, 11, 15, 16, 13, 13, 14, 44],
        ),
    ]

    write_xlsx(OUT_FILE, sheets)

    # Strict XML integrity check on every file inside the .xlsx archive
    with zipfile.ZipFile(OUT_FILE, "r") as zf:
        for member in zf.namelist():
            if member.endswith(".xml") or member.endswith(".rels"):
                ET.fromstring(zf.read(member))

    size_mb = os.path.getsize(OUT_FILE) / (1024 * 1024)
    print(f"Exported: {OUT_FILE}")
    print(f"File size: {size_mb:.2f} MB")
    print(f"States: {len(state_summary_rows)}")
    print(f"Cities: {len(city_summary_rows)}")
    print(f"Unique companies: {len(company_rows)} (cross-city duplicates skipped: {dup_skipped})")
    print("XML validation: PASSED (all workbook XML parts well-formed)")


if __name__ == "__main__":
    main()
