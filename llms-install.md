# Installing Universal MCP in Cline, Cursor, Claude, VS Code & Windsurf

Follow these exact steps to connect **Universal MCP** (`https://api.universalmcp.app/mcp`) to any Model Context Protocol (MCP) client.

## Option 1: Remote Streamable HTTP (Recommended — Zero Local Install)

Add the following entry to your MCP client settings file (`cline_mcp_settings.json`, `.cursor/mcp.json`, or VS Code `.vscode/mcp.json`):

```json
{
  "mcpServers": {
    "universalmcp": {
      "url": "https://api.universalmcp.app/mcp",
      "transport": "streamable-http"
    }
  }
}
```

When the client connects for the first time, it automatically discovers OAuth 2.1 + PKCE S256 metadata at `https://api.universalmcp.app/.well-known/oauth-protected-resource/mcp` and prompts you to sign in to your free Universal MCP workspace (`https://universalmcp.app`).

## Option 2: Local stdio Bridge via `npx` (For Clients Without Remote HTTP Support)

```json
{
  "mcpServers": {
    "universalmcp": {
      "command": "npx",
      "args": ["-y", "@universalmcp/mcp"]
    }
  }
}
```

## Option 3: Public Login-Free Directory Search MCP

To search all 195,884+ supported software tools without signing in, connect to the read-only directory endpoint:

```json
{
  "mcpServers": {
    "universalmcp-directory": {
      "url": "https://universalmcp.app/mcp/directory",
      "transport": "streamable-http"
    }
  }
}
```

## Verification

1. Confirm `tools/list` succeeds against `https://api.universalmcp.app/mcp` (or `search_software` against `https://universalmcp.app/mcp/directory`).
2. Full documentation: https://universalmcp.app/agent-setup
3. Browse 195,884+ software tools: https://universalmcp.app/directory
