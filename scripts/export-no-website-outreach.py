#!/usr/bin/env python3
"""
Export plumbing companies that have an email address but NO website into a
ready-to-use Excel outreach workbook with personalized, natural-sounding
subject lines and email bodies.

Output: exports/Plumbing_No_Website_Email_Outreach.xlsx
"""

from __future__ import annotations

import datetime as dt
import hashlib
import json
import os
import re
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import urlparse
from xml.sax.saxutils import escape

ROOT = Path(__file__).resolve().parent.parent
LISTINGS_DIR = ROOT / "data" / "listings" / "plumbing"
INDEX_PATH = LISTINGS_DIR / "_index.json"
OUT_DIR = ROOT / "exports"
OUT_FILE = OUT_DIR / "Plumbing_No_Website_Email_Outreach.xlsx"
SITE_URL = "https://plumbingcompanies.online"

MIN_INDEXABLE_LISTINGS = 3
CTRL_CHARS_RE = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")
EMAIL_RE = re.compile(r"^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$")

BAD_EMAIL_PREFIXES = (
    "noreply@", "no-reply@", "donotreply@", "do-not-reply@",
    "mailer-daemon@", "postmaster@", "abuse@", "spam@",
)

FREE_EMAIL_DOMAINS = {
    "gmail.com", "googlemail.com", "yahoo.com", "ymail.com", "rocketmail.com",
    "aol.com", "hotmail.com", "outlook.com", "live.com", "msn.com",
    "icloud.com", "me.com", "mac.com", "comcast.net", "verizon.net",
    "att.net", "sbcglobal.net", "bellsouth.net", "cox.net", "charter.net",
    "earthlink.net", "protonmail.com", "proton.me", "zoho.com", "mail.com",
    "gmx.com", "frontier.com", "windstream.net", "optonline.net", "roadrunner.com",
    "twc.com", "optimum.net", "netzero.net", "juno.com", "q.com", "centurylink.net",
}

SOCIAL_ONLY_HOSTS = {
    "facebook.com", "m.facebook.com", "fb.com", "instagram.com",
    "tiktok.com", "x.com", "twitter.com", "yelp.com", "linkedin.com",
    "youtube.com", "youtu.be", "nextdoor.com", "angi.com", "thumbtack.com",
    "yellowpages.com", "mapquest.com", "bbb.org", "manta.com",
}


def clean_str(val: object) -> str:
    if val is None:
        return ""
    s = str(val).strip()
    s = CTRL_CHARS_RE.sub("", s)
    s = re.sub(r"\s+", " ", s)
    return s


def is_valid_outreach_email(email: str) -> bool:
    low = email.lower()
    if not EMAIL_RE.match(low):
        return False
    if any(low.startswith(p) for p in BAD_EMAIL_PREFIXES):
        return False
    if low.endswith((".gov", ".edu", ".mil", ".png", ".jpg")):
        return False
    return True


def is_free_email(email: str) -> bool:
    domain = email.lower().split("@", 1)[-1]
    return domain in FREE_EMAIL_DOMAINS


def is_social_only_url(url: str) -> bool:
    if not url:
        return False
    try:
        u = url if "://" in url else f"https://{url}"
        host = (urlparse(u).hostname or "").lower()
        if host.startswith("www."):
            host = host[4:]
        return host in SOCIAL_ONLY_HOSTS
    except Exception:
        return False


def stable_idx(key: str, n: int) -> int:
    digest = hashlib.md5(key.encode("utf-8")).hexdigest()
    return int(digest[:8], 16) % n


def build_no_website_email(company: str, city: str, state_code: str, listing_url: str) -> tuple[str, str]:
    variant = stable_idx(f"{company}|{city}|{state_code}", 4)

    if variant == 0:
        subject = f"Added {company} to our {city} plumbing directory"
        body = (
            f"Hi {company} team,\n\n"
            f"We run PlumbingCompanies.online, one of the largest plumbing directories in the US. "
            f"While updating our {city}, {state_code} listings, we added your business details — "
            f"you can check your city page here:\n"
            f"{listing_url}\n\n"
            f"I noticed we couldn't find a website for you during our research. If you'd like to get "
            f"a simple, clean website set up, or want to be featured in the #1 spot for {city}, "
            f"just reply here and I'd be happy to help.\n\n"
            f"Best,\n"
            f"PlumbingCompanies.online"
        )
    elif variant == 1:
        subject = f"Quick note about your {city} listing on PlumbingCompanies.online"
        body = (
            f"Hi there,\n\n"
            f"I'm reaching out from PlumbingCompanies.online — one of the largest US plumbing directories. "
            f"We recently put together our {city}, {state_code} page and included {company}'s details here:\n"
            f"{listing_url}\n\n"
            f"While looking you up, we didn't see a website listed for your business. If you need a "
            f"straightforward website built, or if you're interested in taking the #1 featured spot for {city}, "
            f"feel free to reply and we can chat.\n\n"
            f"Thanks,\n"
            f"PlumbingCompanies.online"
        )
    elif variant == 2:
        subject = f"Your {city} listing + quick question for {company}"
        body = (
            f"Hi {company},\n\n"
            f"We run PlumbingCompanies.online, one of the largest plumbing directories in the USA. "
            f"We added your business to our {city}, {state_code} directory here:\n"
            f"{listing_url}\n\n"
            f"During our research we couldn't find a website for you. If you've been meaning to set up "
            f"a website — or would like to lock in the #1 featured spot for the {city} area — "
            f"just reply to this email and let me know.\n\n"
            f"Best,\n"
            f"PlumbingCompanies.online"
        )
    else:
        subject = f"{company} — listed on our {city} plumbing page"
        body = (
            f"Hi {company} team,\n\n"
            f"Just a quick heads-up — we run PlumbingCompanies.online (one of the largest plumbing directories "
            f"in the US) and added your business details to our {city}, {state_code} listing:\n"
            f"{listing_url}\n\n"
            f"We didn't find a website for your company while updating the page. If you'd like help setting up "
            f"a clean website, or want to get featured at #1 in {city}, just shoot me a quick reply.\n\n"
            f"Cheers,\n"
            f"PlumbingCompanies.online"
        )

    return subject, body


def build_social_only_email(company: str, city: str, state_code: str, listing_url: str) -> tuple[str, str]:
    subject = f"Added {company} to our {city} plumbing directory"
    body = (
        f"Hi {company} team,\n\n"
        f"We run PlumbingCompanies.online, one of the largest plumbing directories in the US. "
        f"We added your business details to our {city}, {state_code} page here:\n"
        f"{listing_url}\n\n"
        f"During our research we only saw a social profile for you and no standalone website. "
        f"If you'd like help setting up a clean website for your business, or want to be featured in "
        f"the #1 spot for {city}, just reply here and I'd be glad to share options.\n\n"
        f"Best,\n"
        f"PlumbingCompanies.online"
    )
    return subject, body


def col_letter(idx: int) -> str:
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


def build_styles_xml() -> str:
    # Style 0: default (top-aligned)
    # Style 1: bold white header on blue
    # Style 2: wrapped text top-aligned (for Email Body & Subject)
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
        '<cellXfs count="3">'
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1">'
        '<alignment vertical="top"/>'
        "</xf>"
        '<xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1">'
        '<alignment vertical="center" wrapText="0"/>'
        "</xf>"
        '<xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1">'
        '<alignment vertical="top" wrapText="1"/>'
        "</xf>"
        "</cellXfs>"
        '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>'
        "</styleSheet>"
    )


def build_sheet_xml(
    headers: list[str],
    rows: list[list[object]],
    col_widths: list[float],
    sst: SharedStrings,
    wrap_cols: set[int],
    row_height: int | None = None,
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

    parts.append('<row r="1" ht="24" customHeight="1">')
    for c_idx, h in enumerate(headers, start=1):
        ref = f"{col_letter(c_idx)}1"
        s_idx = sst.add(h)
        parts.append(f'<c r="{ref}" t="s" s="1"><v>{s_idx}</v></c>')
    parts.append("</row>")

    row_attr = f' ht="{row_height}" customHeight="1"' if row_height else ""
    for r_offset, row in enumerate(rows, start=2):
        row_cells = [f'<row r="{r_offset}"{row_attr}>']
        for c_idx, val in enumerate(row, start=1):
            if val is None or val == "":
                continue
            ref = f"{col_letter(c_idx)}{r_offset}"
            style = 2 if c_idx in wrap_cols else 0
            if isinstance(val, (int, float)) and not isinstance(val, bool):
                row_cells.append(f'<c r="{ref}" s="{style}"><v>{val}</v></c>')
            else:
                s_idx = sst.add(str(val))
                row_cells.append(f'<c r="{ref}" t="s" s="{style}"><v>{s_idx}</v></c>')
        row_cells.append("</row>")
        parts.append("".join(row_cells))

    parts.append("</sheetData>")
    parts.append(f'<autoFilter ref="{dim_ref}"/>')
    parts.append("</worksheet>")
    return "".join(parts)


def write_xlsx(
    path: Path,
    sheets: list[tuple[str, list[str], list[list[object]], list[float], set[int], int | None]],
) -> None:
    sst = SharedStrings()
    sheet_xmls: list[tuple[str, str]] = []
    for idx, (name, headers, rows, widths, wrap_cols, row_height) in enumerate(sheets):
        xml_str = build_sheet_xml(
            headers, rows, widths, sst, wrap_cols, row_height, tab_selected=(idx == 0)
        )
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
        '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'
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
        "<dc:title>Plumbing Companies Without Website - Email Outreach</dc:title>"
        "<dc:creator>PlumbingCompanies.online</dc:creator>"
        f'<dcterms:created xsi:type="dcterms:W3CDTF">{now_iso}</dcterms:created>'
        f'<dcterms:modified xsi:type="dcterms:W3CDTF">{now_iso}</dcterms:modified>'
        "</cp:coreProperties>"
    )

    app_xml = (
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
        '<Properties xmlns="http://schemas.openxmlformats.org/officeDocument/2006/extended-properties">'
        "<Application>PlumbingCompanies.online Outreach Exporter</Application>"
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
    city_entries.sort(key=lambda e: (e["stateName"].lower(), e["cityName"].lower()))

    no_web_leads: list[tuple[int, str, str, str, list[object]]] = []
    social_leads: list[list[object]] = []
    city_counts: dict[tuple[str, str, str, str], list[int]] = {}  # (state, sc, city, url) -> [total, free_email]

    seen_emails: set[str] = set()
    dup_emails = 0
    invalid_emails = 0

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
        city_url = f"{SITE_URL}/plumbing/{state_slug}/{city_slug}/"

        for b in data.get("businesses", []):
            email = clean_str(b.get("email"))
            if not email:
                continue
            if not is_valid_outreach_email(email):
                invalid_emails += 1
                continue

            website = clean_str(b.get("website"))
            company = clean_str(b.get("name"))
            phone = clean_str(b.get("phone"))
            address = clean_str(b.get("address"))
            rank = int(b.get("rank") or 0)

            email_key = email.lower()
            if not website:
                if email_key in seen_emails:
                    dup_emails += 1
                    continue
                seen_emails.add(email_key)

                free = is_free_email(email)
                email_type = "Free Email (Best Prospect)" if free else "Custom Domain"
                subject, body = build_no_website_email(company, city_name, state_code, city_url)

                no_web_leads.append(
                    (
                        0 if free else 1,
                        state_name.lower(),
                        city_name.lower(),
                        company.lower(),
                        [
                            state_name,
                            state_code,
                            city_name,
                            company,
                            email,
                            email_type,
                            phone,
                            address,
                            rank,
                            city_url,
                            subject,
                            body,
                            "",
                        ],
                    )
                )

                ckey = (state_name, state_code, city_name, city_url)
                if ckey not in city_counts:
                    city_counts[ckey] = [0, 0]
                city_counts[ckey][0] += 1
                if free:
                    city_counts[ckey][1] += 1

            elif is_social_only_url(website):
                if email_key in seen_emails:
                    continue
                seen_emails.add(email_key)
                subject, body = build_social_only_email(company, city_name, state_code, city_url)
                social_leads.append(
                    [
                        state_name,
                        state_code,
                        city_name,
                        company,
                        email,
                        website,
                        phone,
                        address,
                        rank,
                        city_url,
                        subject,
                        body,
                        "",
                    ]
                )

    # Sort No-Website Leads: Free Email first -> State -> City -> Company Name
    no_web_leads.sort(key=lambda x: (x[0], x[1], x[2], x[3]))
    no_web_rows = [x[4] for x in no_web_leads]
    free_count = sum(1 for x in no_web_leads if x[0] == 0)

    # Sort City Breakdown by Total Leads desc -> State -> City
    city_breakdown_rows: list[list[object]] = []
    for (st, sc, ct, url), (tot, fr) in sorted(
        city_counts.items(), key=lambda kv: (-kv[1][0], kv[0][0].lower(), kv[0][2].lower())
    ):
        city_breakdown_rows.append([st, sc, ct, tot, fr, tot - fr, url])

    sheets = [
        (
            "No Website Leads",
            [
                "State",
                "State Code",
                "City",
                "Company Name",
                "Email",
                "Email Type",
                "Phone",
                "Street Address",
                "City Rank",
                "Listing URL",
                "Email Subject",
                "Email Body",
                "Outreach Status",
            ],
            no_web_rows,
            [15, 11, 18, 32, 30, 24, 16, 36, 10, 44, 42, 68, 16],
            {11, 12},
            135,
        ),
        (
            "Social-Only URL Leads",
            [
                "State",
                "State Code",
                "City",
                "Company Name",
                "Email",
                "Current Social Link",
                "Phone",
                "Street Address",
                "City Rank",
                "Listing URL",
                "Email Subject",
                "Email Body",
                "Outreach Status",
            ],
            social_leads,
            [15, 11, 18, 32, 30, 36, 16, 36, 10, 44, 42, 68, 16],
            {11, 12},
            135,
        ),
        (
            "City Breakdown",
            [
                "State",
                "State Code",
                "City",
                "Total No-Website Leads",
                "Free Email Leads",
                "Custom Domain Leads",
                "City Listing URL",
            ],
            city_breakdown_rows,
            [16, 11, 20, 22, 18, 20, 48],
            set(),
            None,
        ),
    ]

    write_xlsx(OUT_FILE, sheets)

    with zipfile.ZipFile(OUT_FILE, "r") as zf:
        for member in zf.namelist():
            if member.endswith(".xml") or member.endswith(".rels"):
                ET.fromstring(zf.read(member))

    size_kb = os.path.getsize(OUT_FILE) / 1024
    print(f"Exported: {OUT_FILE}")
    print(f"File size: {size_kb:.1f} KB")
    print(f"No-website leads with unique email: {len(no_web_rows)} (Free Email: {free_count}, Custom Domain: {len(no_web_rows) - free_count})")
    print(f"Bonus social-only URL leads:        {len(social_leads)}")
    print(f"Cities represented:                 {len(city_breakdown_rows)}")
    print(f"Skipped duplicates: {dup_emails}, invalid emails: {invalid_emails}")
    print("XML validation: PASSED")


if __name__ == "__main__":
    main()
