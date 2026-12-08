"""Zero-dependency CLI & SDK for Universal MCP (https://universalmcp.app)."""

from __future__ import annotations

import argparse
import json
import sys
import urllib.error
import urllib.request
from typing import Any

DEFAULT_DIRECTORY_URL = "https://universalmcp.app/mcp/directory"
DEFAULT_GATEWAY_URL = "https://api.universalmcp.app/mcp"


def search_software(query: str, limit: int = 5, directory_url: str = DEFAULT_DIRECTORY_URL, timeout: float = 15.0) -> dict[str, Any]:
    cleaned = query.strip()
    if not cleaned:
        raise ValueError("query must be non-empty")
    payload = {
        "jsonrpc": "2.0",
        "id": 1,
        "method": "tools/call",
        "params": {
            "name": "search_software",
            "arguments": {"query": cleaned, "limit": max(1, min(int(limit), 25))},
        },
    }
    req = urllib.request.Request(
        directory_url,
        data=json.dumps(payload).encode("utf-8"),
        headers={"Content-Type": "application/json", "Accept": "application/json", "User-Agent": "universalmcp-py/1.0.0"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        return json.loads(resp.read().decode("utf-8"))


def generate_config(client: str = "cursor", slug: str = "", gateway_url: str = DEFAULT_GATEWAY_URL) -> dict[str, Any]:
    endpoint = f"{gateway_url.rstrip('/')}/{slug.strip()}" if slug.strip() else gateway_url.rstrip("/")
    key = f"universalmcp-{slug.strip()}" if slug.strip() else "universalmcp"
    c = client.strip().lower()
    if c == "claude-desktop":
        return {"mcpServers": {key: {"command": "npx", "args": ["-y", "@universalmcp/mcp", "--url", endpoint]}}}
    if c == "vscode":
        return {"servers": {key: {"type": "http", "url": endpoint}}}
    if c in {"cursor", "cline", "windsurf", "http"}:
        return {"mcpServers": {key: {"url": endpoint}}}
    raise ValueError(f"Unsupported client '{client}'")


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="universalmcp", description="Universal MCP CLI (https://universalmcp.app)")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_search = sub.add_parser("search", help="Search the 195,884+ Universal MCP software catalog")
    p_search.add_argument("query", help="Software name or capability")
    p_search.add_argument("--limit", type=int, default=5)

    p_cfg = sub.add_parser("config", help="Generate copy-paste MCP client configuration JSON")
    p_cfg.add_argument("--client", default="cursor", choices=["cursor", "claude-desktop", "vscode", "cline", "windsurf", "http"])
    p_cfg.add_argument("--slug", default="", help="Optional specific software slug (omit for unified hub)")

    args = parser.parse_args(argv)
    if args.cmd == "config":
        print(json.dumps(generate_config(args.client, args.slug), indent=2))
        return 0
    if args.cmd == "search":
        try:
            data = search_software(args.query, limit=args.limit)
        except (ValueError, urllib.error.URLError) as exc:
            print(f"Error: {exc}", file=sys.stderr)
            return 1
        print(json.dumps(data, indent=2))
        return 0
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
