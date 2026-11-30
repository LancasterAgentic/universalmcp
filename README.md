# UniversalMCP

[![UniversalMCP MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**Connect ChatGPT, Claude, GrokBot, and other AI apps to 16,893+ business software APIs over stateless remote Streamable HTTP MCP.**

UniversalMCP gives your AI assistant live, permission-controlled access to your CRM, accounting, fundraising, helpdesk, ecommerce, project management, HR, and DevOps tools in under 60 seconds, with no local runtime to install and zero stored business records.

- **Website & Directory:** [https://universalmcp.app](https://universalmcp.app)
- **Flagship Hub Endpoint (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Dedicated Per-App Endpoints:** `https://api.universalmcp.app/mcp/<slug>`
- **Authentication:** OAuth 2.0 / 2.1 Dynamic Discovery (`/.well-known/oauth-protected-resource`) with bring-your-own app credentials
- **Pricing:** **Free (`$0/mo`)** for 1 user per company domain with unlimited apps forever; **Team (`$25/additional user/mo`)** for shared company connections and per-user, per-area permissions
- **Operator:** [Lancaster Agentic LLC](https://universalmcp.app) (`ops@universalmcp.app`)

---

## How Endpoints Work

UniversalMCP exposes two remote Streamable HTTP MCP patterns:

1. **Flagship Hub (`https://api.universalmcp.app/mcp`)**: Connect once to access all business apps linked to your UniversalMCP account.
2. **Per-App Endpoints (`https://api.universalmcp.app/mcp/<slug>`)**: Connect a single dedicated app directly (for example, `https://api.universalmcp.app/mcp/givebutter` or `https://api.universalmcp.app/mcp/quickbooks`).

Both endpoint modes speak standard MCP over Streamable HTTP and advertise RFC 9728 OAuth 2.0 / 2.1 Protected Resource Metadata automatically, so modern AI apps handle sign-in natively without manual token copying.

---

## Quickstart Setup by AI Client

### ChatGPT

1. Open **ChatGPT** and go to **Settings -> Apps & Connectors -> Create** (Developer Mode or Custom Connector).
2. Enter the server name (`UniversalMCP` or your specific app name).
3. Paste the remote MCP URL:
   ```text
   https://api.universalmcp.app/mcp
   ```
   *(Or a dedicated per-app URL such as `https://api.universalmcp.app/mcp/givebutter`.)*
4. Select **OAuth** authentication and click **Create**, then sign in through your app's standard login screen.

### Claude (Web & Desktop)

1. Open **Claude** and go to **Settings -> Connectors -> Add custom connector**.
2. Set the name to `UniversalMCP` and paste the remote MCP URL:
   ```text
   https://api.universalmcp.app/mcp
   ```
3. Click **Add** and complete the OAuth 2.0 browser sign-in prompt.

### GrokBot

1. Open **GrokBot** and open **Integrations / MCP Connections -> Add Remote MCP Server**.
2. Paste `https://api.universalmcp.app/mcp` (or `https://api.universalmcp.app/mcp/<slug>`).
3. Authorize via OAuth 2.0 to connect your business apps with view-only defaults and 1-click disconnect.

### Claude Code

```bash
claude mcp add --transport http universalmcp https://api.universalmcp.app/mcp
```

Or connect a single dedicated app:

```bash
claude mcp add --transport http givebutter https://api.universalmcp.app/mcp/givebutter
```

### Cursor

Add the following to `~/.cursor/mcp.json` or `.cursor/mcp.json` in your project root (see [`examples/mcp.json`](./examples/mcp.json)):

```json
{
  "mcpServers": {
    "universalmcp": {
      "url": "https://api.universalmcp.app/mcp"
    }
  }
}
```

### VS Code (GitHub Copilot / MCP)

Add the following to `.vscode/mcp.json`:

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

### Windsurf

Add the following to `~/.codeium/windsurf/mcp_config.json`:

```json
{
  "mcpServers": {
    "universalmcp": {
      "serverUrl": "https://api.universalmcp.app/mcp"
    }
  }
}
```

---

## Featured Business App Setup Guides

Browse all **16,893+ live business software guides** at [https://universalmcp.app](https://universalmcp.app). Below are 30 high-intent apps across major software categories, each with its live setup guide and dedicated remote MCP URL:

| Category | Software | Dedicated MCP Endpoint | Live Setup Guide |
|---|---|---|---|
| **Nonprofit & Fundraising** | Givebutter | `https://api.universalmcp.app/mcp/givebutter` | [Givebutter MCP Guide](https://universalmcp.app/mcp/givebutter) |
| **Nonprofit & Fundraising** | Classy (GoFundMe Pro) | `https://api.universalmcp.app/mcp/classy-gofundme-pro` | [Classy MCP Guide](https://universalmcp.app/mcp/classy-gofundme-pro) |
| **Nonprofit & Fundraising** | Bloomerang | `https://api.universalmcp.app/mcp/bloomerang` | [Bloomerang MCP Guide](https://universalmcp.app/mcp/bloomerang) |
| **Nonprofit & Fundraising** | Donorbox | `https://api.universalmcp.app/mcp/donorbox` | [Donorbox MCP Guide](https://universalmcp.app/mcp/donorbox) |
| **CRM & Sales** | HubSpot | `https://api.universalmcp.app/mcp/hubspot` | [HubSpot MCP Guide](https://universalmcp.app/mcp/hubspot) |
| **CRM & Sales** | Salesforce | `https://api.universalmcp.app/mcp/salesforce` | [Salesforce MCP Guide](https://universalmcp.app/mcp/salesforce) |
| **CRM & Sales** | Pipedrive | `https://api.universalmcp.app/mcp/pipedrive` | [Pipedrive MCP Guide](https://universalmcp.app/mcp/pipedrive) |
| **CRM & Sales** | Zoho CRM | `https://api.universalmcp.app/mcp/zoho-crm` | [Zoho CRM MCP Guide](https://universalmcp.app/mcp/zoho-crm) |
| **Accounting & Finance** | QuickBooks Online | `https://api.universalmcp.app/mcp/quickbooks` | [QuickBooks Online MCP Guide](https://universalmcp.app/mcp/quickbooks) |
| **Accounting & Finance** | Xero | `https://api.universalmcp.app/mcp/xero` | [Xero MCP Guide](https://universalmcp.app/mcp/xero) |
| **Accounting & Finance** | NetSuite | `https://api.universalmcp.app/mcp/netsuite` | [NetSuite MCP Guide](https://universalmcp.app/mcp/netsuite) |
| **Accounting & Finance** | FreshBooks | `https://api.universalmcp.app/mcp/freshbooks` | [FreshBooks MCP Guide](https://universalmcp.app/mcp/freshbooks) |
| **Accounting & Finance** | Stripe | `https://api.universalmcp.app/mcp/stripe` | [Stripe MCP Guide](https://universalmcp.app/mcp/stripe) |
| **Helpdesk & Support** | Zendesk | `https://api.universalmcp.app/mcp/zendesk` | [Zendesk MCP Guide](https://universalmcp.app/mcp/zendesk) |
| **Helpdesk & Support** | Freshdesk | `https://api.universalmcp.app/mcp/freshdesk` | [Freshdesk MCP Guide](https://universalmcp.app/mcp/freshdesk) |
| **Helpdesk & Support** | Helpshift | `https://api.universalmcp.app/mcp/helpshift` | [Helpshift MCP Guide](https://universalmcp.app/mcp/helpshift) |
| **Helpdesk & Support** | Tawk.to | `https://api.universalmcp.app/mcp/tawk-to` | [Tawk.to MCP Guide](https://universalmcp.app/mcp/tawk-to) |
| **Ecommerce & Retail** | Shopify | `https://api.universalmcp.app/mcp/shopify` | [Shopify MCP Guide](https://universalmcp.app/mcp/shopify) |
| **Ecommerce & Retail** | BigCommerce | `https://api.universalmcp.app/mcp/bigcommerce` | [BigCommerce MCP Guide](https://universalmcp.app/mcp/bigcommerce) |
| **Ecommerce & Retail** | Big Cartel | `https://api.universalmcp.app/mcp/big-cartel` | [Big Cartel MCP Guide](https://universalmcp.app/mcp/big-cartel) |
| **Ecommerce & Retail** | Narvar | `https://api.universalmcp.app/mcp/narvar` | [Narvar MCP Guide](https://universalmcp.app/mcp/narvar) |
| **Project Management** | Asana | `https://api.universalmcp.app/mcp/asana` | [Asana MCP Guide](https://universalmcp.app/mcp/asana) |
| **Project Management** | Monday.com | `https://api.universalmcp.app/mcp/monday-com` | [Monday.com MCP Guide](https://universalmcp.app/mcp/monday-com) |
| **Project Management** | Jira | `https://api.universalmcp.app/mcp/jira` | [Jira MCP Guide](https://universalmcp.app/mcp/jira) |
| **Project Management** | Notion | `https://api.universalmcp.app/mcp/notion` | [Notion MCP Guide](https://universalmcp.app/mcp/notion) |
| **Project Management** | Airtable | `https://api.universalmcp.app/mcp/airtable` | [Airtable MCP Guide](https://universalmcp.app/mcp/airtable) |
| **HR & Payroll** | ADP Workforce Now | `https://api.universalmcp.app/mcp/adp-workforce-now` | [ADP Workforce Now MCP Guide](https://universalmcp.app/mcp/adp-workforce-now) |
| **HR & Payroll** | Gusto | `https://api.universalmcp.app/mcp/gusto` | [Gusto MCP Guide](https://universalmcp.app/mcp/gusto) |
| **DevTools & Security** | DigiCert | `https://api.universalmcp.app/mcp/digicert` | [DigiCert MCP Guide](https://universalmcp.app/mcp/digicert) |
| **DevTools & Security** | Split (Harness) | `https://api.universalmcp.app/mcp/split-harness` | [Split (Harness) MCP Guide](https://universalmcp.app/mcp/split-harness) |
| **DevTools & Security** | Osano | `https://api.universalmcp.app/mcp/osano` | [Osano MCP Guide](https://universalmcp.app/mcp/osano) |


### Browse All 16,893 MCP Servers (A-Z Directory)

Every single supported business app has its own dedicated remote MCP endpoint (`https://api.universalmcp.app/mcp/<slug>`) and live setup guide (`https://universalmcp.app/mcp/<slug>`), split into 35 fast-loading directory pages so GitHub renders 100% of rows with zero truncation:

**[0-9](docs/directory/0-9.md) | [A](docs/directory/a-1.md) | [B](docs/directory/b-1.md) | [C](docs/directory/c-1.md) | [D](docs/directory/d.md) | [E](docs/directory/e.md) | [F](docs/directory/f.md) | [G](docs/directory/g.md) | [H](docs/directory/h.md) | [I](docs/directory/i.md) | [J](docs/directory/j.md) | [K](docs/directory/k.md) | [L](docs/directory/l.md) | [M](docs/directory/m-1.md) | [N](docs/directory/n.md) | [O](docs/directory/o.md) | [P](docs/directory/p-1.md) | [Q](docs/directory/q.md) | [R](docs/directory/r.md) | [S](docs/directory/s-1.md) | [T](docs/directory/t-1.md) | [U](docs/directory/u.md) | [V](docs/directory/v.md) | [W](docs/directory/w.md) | [X](docs/directory/x.md) | [Y](docs/directory/y.md) | [Z](docs/directory/z.md)**

- **Full A-Z Directory & Category Index:** [`docs/directory/README.md`](./docs/directory/README.md)
- **AI Crawler Index (`llms.txt`):** [`llms.txt`](./llms.txt)
- **Complete 1-Fetch Endpoint List (`llms-full.txt`):** [`llms-full.txt`](./llms-full.txt)
- **Machine-Readable TSV (`16,893` rows):** [`catalog/endpoints.tsv`](./catalog/endpoints.tsv)

---

## Security, Permissions & Pricing

- **Zero stored business records:** UniversalMCP acts as a stateless pass-through connector. Your passwords never appear in AI chat threads, and business records are never stored at rest or used to train AI models.
- **View-only defaults & 1-click disconnect:** New app connections start in view-only mode, every action is logged in a timestamped activity timeline, and any app can be disconnected in one click.
- **Per-user, per-area permissions (Team plan):** Control exactly which software areas each teammate can view or update (such as Customers, Invoices, Orders, or Inventory). For newly connected apps, immediate access works right away while custom per-area controls are built within 24 hours.
- **Simple Pricing:**
  - **Free (`$0/month`):** 1 user per company domain, free forever, unlimited business apps connected, works with ChatGPT, Claude, GrokBot, and other AI apps, no credit card required.
  - **Team (`$25/additional user/month`):** First user stays free, plus shared company connections and per-user, per-area permissions across your domain.

---

## Links & Legal

- **Homepage:** [https://universalmcp.app](https://universalmcp.app)
- **Official MCP Registry:** [app.universalmcp/hub](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
- **Glama Connector Listing:** [glama.ai/mcp/connectors/app.universalmcp/hub](https://glama.ai/mcp/connectors/app.universalmcp/hub)
- **Privacy Policy:** [https://universalmcp.app/privacy](https://universalmcp.app/privacy)
- **Terms of Service:** [https://universalmcp.app/terms](https://universalmcp.app/terms)
- **Contact:** `ops@universalmcp.app`

Operated by **Lancaster Agentic LLC**. Licensed under the [MIT License](./LICENSE).
