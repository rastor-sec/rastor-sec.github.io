#!/usr/bin/env python3
"""Update the static engine-version fallback in index.html.

Run from the repository root or via the sync-version workflow. The client-side
script still refreshes the version from GitHub on page load; this keeps the
no-JavaScript/SEO fallback current as well.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

SEMVER = re.compile(r"^v\d+\.\d+\.\d+$")


def parse_semver(value: str) -> tuple[int, ...]:
    return tuple(int(part) for part in value.removeprefix("v").split("."))


def main() -> int:
    if len(sys.argv) != 2:
        print("usage: sync_version.py vX.Y.Z", file=sys.stderr)
        return 2
    tag = sys.argv[1].strip()
    if not SEMVER.match(tag):
        print(f"invalid engine tag: {tag!r}", file=sys.stderr)
        return 2

    index = Path(__file__).resolve().parent.parent / "index.html"
    text = index.read_text(encoding="utf-8")
    match = re.search(r"data-engine-version>([^<]+)<", text)
    if not match:
        print("data-engine-version marker not found", file=sys.stderr)
        return 1

    old_version = match.group(1).strip()
    if old_version == tag:
        print(f"index.html already at {tag}")
        return 0
    if not SEMVER.match(old_version):
        print(f"unexpected current version: {old_version!r}", file=sys.stderr)
        return 1
    if parse_semver(tag) < parse_semver(old_version):
        # A push can reach this script before a release is public; never
        # downgrade the static fallback to an older release.
        print(f"index.html is newer ({old_version}) than release {tag}; skipping")
        return 0

    old_semver = old_version.removeprefix("v")
    new_semver = tag.removeprefix("v")
    # A single bare-semver replacement also updates the v-prefixed tags. Doing
    # it once avoids re-processing a new version that contains the old number
    # (for example v0.5.0 -> v10.5.0).
    text = text.replace(old_semver, new_semver)
    index.write_text(text, encoding="utf-8")
    print(f"index.html: {old_version} -> {tag}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
