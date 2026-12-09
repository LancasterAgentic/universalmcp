# universalmcp

[![Pricing: 100% Free](https://img.shields.io/badge/Pricing-100%25%20Free-16a34a)](https://universalmcp.app)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/packages/cli/LICENSE)

**100% Free for individuals and teams** — Zero-dependency OSS CLI and remote Streamable HTTP MCP bridge connecting **ChatGPT**, **Claude**, **Gemini**, **Claude Code**, **Cursor**, **VS Code**, **Windsurf**, and **Cline** to **100,000+ business software tools** (including 10,000+ live verified public APIs).

- **Website & Live Directory:** [https://universalmcp.app](https://universalmcp.app)
- **Connect Software Dashboard:** [https://app.universalmcp.app/connect](https://app.universalmcp.app/connect)
- **Flagship Hub Endpoint (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Dedicated Per-Software Endpoints:** `https://api.universalmcp.app/mcp/<slug>`
- **Public Directory Search MCP (No Login):** `https://universalmcp.app/mcp/directory`
- **Docs & Machine-Readable Index:** [https://universalmcp.app/docs/mcp](https://universalmcp.app/docs/mcp) · [`/llms.txt`](https://universalmcp.app/llms.txt)
- **Pricing:** **100% Free** for individuals and teams (unlimited software tools, unlimited teammates, per-person and per-area permissions, no credit card required)
- **Operator:** **[Lancaster Agentic LLC](https://lancasteragentic.com/)** (`Sarasota, FL, USA` · `support@lancasteragentic.com`)

---

## Quick Start (`npx universalmcp`)

No local install or credentials required to discover endpoints, view setup guides, or generate client configs:

```bash
# 1. Get the MCP endpoint, setup guide, browser connect link & config for any software tool
npx universalmcp hubspot
npx universalmcp connect quickbooks --open

# 2. Search 100,000+ software tools directly from your terminal (zero login)
npx universalmcp search "accounting" --limit 5

# 3. Inspect available read/write actions and permission areas before connecting
npx universalmcp actions stripe invoice --mode read

# 4. Generate ready-to-paste configs for Cursor, VS Code, Claude Code, Claude Desktop, Windsurf, or Cline
npx universalmcp config hubspot --client vscode
npx universalmcp config quickbooks --client claude-code

# 5. Sign in once via OAuth 2.0 Device Flow (RFC 8628) or bridge stdio-only clients
npx universalmcp login
npx universalmcp bridge
```

Pass `--json` to `connect`, `search`, `actions`, or `url` for clean machine-readable JSON output in scripts and coding agents.

---

## Direct Remote Connection (No Local Runtime Required)

Most modern AI clients connect directly to **Universal MCP** over remote Streamable HTTP with automatic OAuth 2.1 discovery (`/.well-known/oauth-protected-resource`):

### ChatGPT, Claude, or Gemini
Add `https://api.universalmcp.app/mcp` (or a dedicated software URL such as `https://api.universalmcp.app/mcp/hubspot`) as a remote connector and authorize via OAuth 2.1.

### Claude Code
```bash
claude mcp add --transport http universalmcp https://api.universalmcp.app/mcp
```

### Cursor / Windsurf / Cline (`mcp.json`)
```json
{
  "mcpServers": {
    "universalmcp": {
      "url": "https://api.universalmcp.app/mcp"
    }
  }
}
```

### VS Code (`.vscode/mcp.json`)
```json
{
  "servers": {
    "universalmcp": {
      "type": "http",
      "url": "https://api.universalmcp.app/mcp"
    }
  }
}
```

---

## Popular Software Guides

Browse verified public API guides at [https://universalmcp.app](https://universalmcp.app) or in our [sharded GitHub repositories](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md):

| Software | Setup Guide | Connect Link | Remote MCP Endpoint |
|---|---|---|---|
| **HubSpot** | [Guide](https://universalmcp.app/mcp/hubspot) | [Connect](https://app.universalmcp.app/connect?system=hubspot) | `https://api.universalmcp.app/mcp/hubspot` |
| **QuickBooks Online** | [Guide](https://universalmcp.app/mcp/quickbooks) | [Connect](https://app.universalmcp.app/connect?system=quickbooks) | `https://api.universalmcp.app/mcp/quickbooks` |
| **Salesforce** | [Guide](https://universalmcp.app/mcp/salesforce) | [Connect](https://app.universalmcp.app/connect?system=salesforce) | `https://api.universalmcp.app/mcp/salesforce` |
| **Shopify** | [Guide](https://universalmcp.app/mcp/shopify) | [Connect](https://app.universalmcp.app/connect?system=shopify) | `https://api.universalmcp.app/mcp/shopify` |
| **Stripe** | [Guide](https://universalmcp.app/mcp/stripe) | [Connect](https://app.universalmcp.app/connect?system=stripe) | `https://api.universalmcp.app/mcp/stripe` |
| **Givebutter** | [Guide](https://universalmcp.app/mcp/givebutter) | [Connect](https://app.universalmcp.app/connect?system=givebutter) | `https://api.universalmcp.app/mcp/givebutter` |

---

## Security, Privacy & Legal

- **Stateless Pass-Through Architecture:** Zero business records or ERP rows are stored at rest. Customer-supplied API keys and OAuth tokens are envelope-encrypted at rest in our vault, with read-only defaults, DELETE blocked by default, strict host pinning, and per-person / per-area workspace permissions.
- **Compliance Notice:** Universal MCP is not HIPAA-compliant, is not PCI-DSS certified for payment cardholder data, and Lancaster Agentic LLC does not execute BAAs for the free Universal MCP service. Do not connect clinical EHRs or transmit PHI, payment card numbers, or SSNs.
- **Independence:** Universal MCP is an independent third-party integration hub operated by **Lancaster Agentic LLC** and is not affiliated with or endorsed by third-party software vendors.
- **Policies:** [Privacy Policy](https://universalmcp.app/privacy) · [Terms of Service](https://universalmcp.app/terms) · [Security](https://universalmcp.app/security) · [Subprocessors](https://universalmcp.app/subprocessors)
- **License:** MIT License — Copyright (c) 2026 **Lancaster Agentic LLC** (`ops@universalmcp.app`).
