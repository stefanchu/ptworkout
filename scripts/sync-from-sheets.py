#!/usr/bin/env python3
"""Sync workout data from Google Sheets into workout_data.json."""
import csv
import io
import json
import re
import ssl
import urllib.parse
import urllib.request
from datetime import datetime

_SSL_CTX = ssl.create_default_context()
_SSL_CTX.check_hostname = False
_SSL_CTX.verify_mode = ssl.CERT_NONE

SHEET_ID = "1AjJrR80Jaaf-yYfVYJz3mRV5tD01T38BK0t5dVi4yM4"
NUM_MONTHS = 11
OUTPUT_PATH = "/Users/stefanchu/workout-dashboard/app/workout_data.json"

CATEGORY_MAP = {
    "LB Knee-Dominant": "LB Knee-Dominant",
    "LB Hip-Dominant": "LB Hip-Dominant",
    "UB Horizontal Push": "UB Horizontal Push",
    "UB Horizontal Pull": "UB Horizontal Pull",
    "UB Vertical Pull": "UB Vertical Pull",
    "UB Vertical Push": "UB Vertical Push",
    "Core ": "Core",
    "Core": "Core",
    "MetCon(Optional)": "MetCon",
    "Optional Accessories": "Optional Accessories",
    "Power (Optional)": "Power",
    "Arms": "Arms",
}


def fetch_month_csv(month_num):
    sheet_name = f"Month {month_num}"
    url = (
        f"https://docs.google.com/spreadsheets/d/{SHEET_ID}"
        f"/gviz/tq?tqx=out:csv&sheet={urllib.parse.quote(sheet_name)}"
    )
    with urllib.request.urlopen(url, context=_SSL_CTX) as resp:
        return resp.read().decode("utf-8")


def parse_date(s):
    s = s.strip().rstrip(".")
    for fmt in ("%b %d, %y", "%b %d,%y"):
        try:
            return datetime.strptime(s, fmt).strftime("%Y-%m-%d")
        except ValueError:
            pass
    return None


def parse_float(s):
    s = s.strip()
    if not s:
        return None
    try:
        return float(s)
    except ValueError:
        return None


def parse_month(csv_text, month_num):
    reader = csv.reader(io.StringIO(csv_text))
    rows = list(reader)
    if not rows:
        return []

    workouts = []
    current = None
    category = None

    def save_current():
        nonlocal current
        if current and current["exercises"]:
            workouts.append(current)
        current = None

    # Header row contains first workout date
    header = rows[0]
    if len(header) > 1:
        m = re.search(r"Workout Date:\s*(.+)", header[1])
        if m:
            date = parse_date(m.group(1))
            if date:
                current = {"date": date, "month": f"Month {month_num}", "exercises": []}

    for row in rows[1:]:
        row = row + [""] * (10 - len(row))
        col0, col1 = row[0].strip(), row[1].strip()

        if col1 == "Workout":
            save_current()
            continue

        if col1.startswith("Date:"):
            date_part = col1[5:].strip()
            if date_part:
                date = parse_date(date_part)
                if date:
                    current = {"date": date, "month": f"Month {month_num}", "exercises": []}
                    category = None
            continue

        # Skip set-header rows
        if col1 in ("Set 1", "Reps", ""):
            if col0:
                category = CATEGORY_MAP.get(col0, col0)
            continue

        if col0:
            category = CATEGORY_MAP.get(col0, col0)

        if not col1 or current is None or category is None:
            continue

        sets = []
        for i in range(4):
            w = parse_float(row[2 + i * 2])
            r = parse_float(row[3 + i * 2])
            if w is not None or r is not None:
                sets.append({"weight": w, "reps": r})

        if sets:
            current["exercises"].append({
                "category": category,
                "name": col1,
                "sets": sets,
            })

    save_current()
    return workouts


def main():
    all_workouts = []
    seen_dates = set()

    for month_num in range(1, NUM_MONTHS + 1):
        print(f"Fetching Month {month_num}...")
        csv_text = fetch_month_csv(month_num)
        workouts = parse_month(csv_text, month_num)
        for w in workouts:
            if w["date"] not in seen_dates:
                seen_dates.add(w["date"])
                all_workouts.append(w)
            else:
                print(f"  Skipped duplicate date: {w['date']}")
        print(f"  Parsed {len(workouts)} workouts")

    all_workouts.sort(key=lambda w: w["date"])

    with open(OUTPUT_PATH, "w") as f:
        json.dump(all_workouts, f, indent=2)

    print(f"\nWrote {len(all_workouts)} workouts to {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
