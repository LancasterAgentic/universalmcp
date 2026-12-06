# Universal MCP Postman Collections (Collection v2.1)

Import these ready-to-run Postman Collection v2.1 files into Postman or publish them to the Postman Public API Network:

- **`universal-mcp-public-directory.postman_collection.json`** — Login-free Public Directory & Discovery API generated from [`../openapi.yaml`](../openapi.yaml) (`/.well-known/search`, `/mcp/directory`, `/.well-known/mcp/server-card.json`, `/llms.txt`).
- **`universal-mcp-gateway.postman_collection.json`** — OAuth 2.1 + PKCE S256 discovery (`/.well-known/oauth-protected-resource/mcp`, `/.well-known/oauth-authorization-server`) and authenticated Streamable HTTP MCP gateway endpoints (`https://api.universalmcp.app/mcp` and `/mcp/{{softwareSlug}}`).
- **`universal-mcp.postman_environment.json`** — Production environment variables (`baseUrl`, `apiUrl`, `softwareSlug`, `bearerToken`).

## Quick Start

1. Open Postman and click **Import**.
2. Drag in `universal-mcp-public-directory.postman_collection.json`, `universal-mcp-gateway.postman_collection.json`, and `universal-mcp.postman_environment.json`.
3. Select the **Universal MCP Production** environment and run any request in the Public Directory collection immediately with zero login.
4. To test authenticated workspace tools, connect your software at [https://app.universalmcp.app/connect](https://app.universalmcp.app/connect) and paste your OAuth access token into `bearerToken`.

Operated by **Lancaster Agentic LLC** · [https://universalmcp.app](https://universalmcp.app) · `support@universalmcp.app`
