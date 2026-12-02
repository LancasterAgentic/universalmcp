# Universal MCP

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**Connect ChatGPT, Claude, Claude Code, Cursor, VS Code, and other AI tools to 16,893+ software APIs over stateless remote Streamable HTTP MCP.**

Universal MCP gives your AI assistant live, permission-controlled access to your CRM, accounting, fundraising, helpdesk, ecommerce, project management, HR, and DevOps tools in under 60 seconds, with no local runtime to install and zero stored business records.

- **Website & Directory:** [https://universalmcp.app](https://universalmcp.app)
- **Flagship Hub Endpoint (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Dedicated Per-Software Endpoints:** `https://api.universalmcp.app/mcp/<slug>`
- **Authentication:** OAuth 2.0 / 2.1 Dynamic Discovery (`/.well-known/oauth-protected-resource`) with bring-your-own credentials
- **Pricing:** **Free forever** core tier for individuals and teams (unlimited connections, unlimited users, no credit card required; subject to reasonable fair-use limits and our [Terms of Service](https://universalmcp.app/terms))
- **Operator:** [Lancaster Agentic LLC](https://universalmcp.app) (`2021 Synergy Ln, Sarasota, FL 34240, USA`; `support@lancasteragentic.com`)

> **Important Compliance Notice (No HIPAA / No BAA):** Universal MCP is **not** HIPAA-compliant, is **not** PCI-DSS certified for payment cardholder data, and **Lancaster Agentic LLC does not execute Business Associate Agreements (BAAs)** for the free Universal MCP service. Do **not** connect clinical EHRs or transmit Protected Health Information (PHI), patient medical records, payment card numbers, or Social Security numbers through Universal MCP.

---

## How Endpoints Work

Universal MCP exposes two remote Streamable HTTP MCP patterns:

1. **Flagship Hub (`https://api.universalmcp.app/mcp`)**: Connect once to access all software linked to your Universal MCP workspace.
2. **Per-Software Endpoints (`https://api.universalmcp.app/mcp/<slug>`)**: Connect a single dedicated software directly (for example, `https://api.universalmcp.app/mcp/givebutter` or `https://api.universalmcp.app/mcp/quickbooks`).

Both endpoint modes speak standard Model Context Protocol (MCP) over Streamable HTTP and advertise RFC 9728 OAuth 2.0 / 2.1 Protected Resource Metadata automatically, so modern AI tools handle sign-in natively without manual token copying.

---

## Quickstart Setup by AI Client

### ChatGPT

1. Open **ChatGPT** and go to **Settings -> Apps & Connectors -> Create** (Developer Mode or Custom Connector).
2. Enter the server name (`Universal MCP` or your specific software name).
3. Paste the remote MCP URL:
   ```text
   https://api.universalmcp.app/mcp
   ```
   *(Or a dedicated per-software URL such as `https://api.universalmcp.app/mcp/givebutter`.)*
4. Select **OAuth** authentication and click **Create**, then sign in through your software's standard login screen.

### Claude (Web & Desktop)

1. Open **Claude** and go to **Settings -> Connectors -> Add custom connector**.
2. Set the name to `Universal MCP` and paste the remote MCP URL:
   ```text
   https://api.universalmcp.app/mcp
   ```
3. Click **Add** and complete the OAuth 2.0 browser sign-in prompt.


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

## Vertical Repository Network (21 Commercial Vertical Repos)

Our commercial software MCP catalog is organized by industry vertical into dedicated, fast-loading GitHub repositories (with micro-category tables inside `stacks/` so GitHub renders 100% of endpoints with zero truncation). Note: Universal MCP does **not** offer a HIPAA BAA and is **not** intended for clinical EHRs or Protected Health Information (PHI); only non-regulated commercial and operational workflows are supported.

| Vertical Repository | Industry Focus | Tools | Featured Software |
|---|---|---:|---|
| [`LancasterAgentic/accounting-erp-mcp-servers`](https://github.com/LancasterAgentic/accounting-erp-mcp-servers) | Accounting & ERP | 905 | QuickBooks Online, Stripe, Xero, NetSuite, Sage Intacct |
| [`LancasterAgentic/ai-automation-mcp-servers`](https://github.com/LancasterAgentic/ai-automation-mcp-servers) | AI & Automation | 1,841 | Tableau, Bubble, UPS, LangChain, Smartsheet |
| [`LancasterAgentic/business-operations-mcp-servers`](https://github.com/LancasterAgentic/business-operations-mcp-servers) | Business Operations & Vertical SaaS | 341 | Coursera, TinyURL, Namecheap, Huntress, Dreamhost |
| [`LancasterAgentic/communications-productivity-mcp-servers`](https://github.com/LancasterAgentic/communications-productivity-mcp-servers) | Communications & Productivity | 2,400 | Slack, Zoom, Microsoft Word, Microsoft Outlook, Cisco Webex Meetings |
| [`LancasterAgentic/construction-real-estate-mcp-servers`](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers) | Construction & Real Estate | 186 | Buildium, Autodesk Construction Cloud, Guesty, Brightly (Asset Essentials), AppFolio Association Manager |
| [`LancasterAgentic/crm-sales-mcp-servers`](https://github.com/LancasterAgentic/crm-sales-mcp-servers) | CRM & Sales | 1,615 | HubSpot, Mailchimp, Salesforce, Pipedrive, ActiveCampaign |
| [`LancasterAgentic/customer-support-mcp-servers`](https://github.com/LancasterAgentic/customer-support-mcp-servers) | Customer Support & ITSM | 333 | Eventbrite, Zendesk, Freshdesk, Kayako, Crisp |
| [`LancasterAgentic/data-analytics-bi-mcp-servers`](https://github.com/LancasterAgentic/data-analytics-bi-mcp-servers) | Data, Analytics & BI | 963 | Hotjar, MySQL, Meraki Dashboard, PostgreSQL, DVP Data |
| [`LancasterAgentic/devops-security-mcp-servers`](https://github.com/LancasterAgentic/devops-security-mcp-servers) | DevOps, Cloud & Security | 1,943 | Okta, Fastly, Vanta, DigiCert, OpsGenie |
| [`LancasterAgentic/ecommerce-mcp-servers`](https://github.com/LancasterAgentic/ecommerce-mcp-servers) | E-Commerce & Retail | 626 | Shopify, ShipHero, Katana Cloud Manufacturing, BigCommerce, ShipStation |
| [`LancasterAgentic/education-lms-mcp-servers`](https://github.com/LancasterAgentic/education-lms-mcp-servers) | Education & LMS | 266 | Moodle, TalentLMS, KnowBe4, Connecteam, Blackbaud Education Management (ONScool / SIS) |
| [`LancasterAgentic/field-service-mcp-servers`](https://github.com/LancasterAgentic/field-service-mcp-servers) | Field Service, Trades & Automotive | 395 | ServiceTitan, Procore, Jobber, Buildertrend, Housecall Pro |
| [`LancasterAgentic/finance-fintech-mcp-servers`](https://github.com/LancasterAgentic/finance-fintech-mcp-servers) | Finance & FinTech (non-PCI operational workflows only) | 356 | Braintree, Authorize.net, Yandex, Razorpay, Wufoo |
| [`LancasterAgentic/hospitality-events-mcp-servers`](https://github.com/LancasterAgentic/hospitality-events-mcp-servers) | Hospitality, Events & Leisure | 405 | Cvent, Mindbody, SevenRooms, Weezevent, Booking Experts |
| [`LancasterAgentic/hr-payroll-mcp-servers`](https://github.com/LancasterAgentic/hr-payroll-mcp-servers) | HR & Recruiting (non-SSN/non-PHI operational workflows only) | 644 | Gusto, Canvas LMS, ADP Workforce Now, Lever, Paychex |
| [`LancasterAgentic/legal-compliance-mcp-servers`](https://github.com/LancasterAgentic/legal-compliance-mcp-servers) | Legal & Compliance | 281 | PracticePanther, Smokeball, Filevine, Harvey, ZeroTier |
| [`LancasterAgentic/logistics-supply-chain-mcp-servers`](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers) | Logistics, Freight & Fleet | 196 | DHL, Oracle Transportation Management (OTM), Innovative IES TMS, Swoogo, ForeFlight |
| [`LancasterAgentic/manufacturing-inventory-mcp-servers`](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers) | Manufacturing, Inventory & Wholesale | 561 | Fishbowl Inventory, inFlow Inventory, Unleashed Software, Plex Smart Manufacturing Platform, ProShop ERP |
| [`LancasterAgentic/marketing-analytics-mcp-servers`](https://github.com/LancasterAgentic/marketing-analytics-mcp-servers) | Marketing & Growth | 1,533 | Teachable, Marketo, ConvertKit, Adobe Workfront, Linktree |
| [`LancasterAgentic/nonprofit-mcp-servers`](https://github.com/LancasterAgentic/nonprofit-mcp-servers) | Nonprofit, Fundraising & Civic | 153 | Givebutter, Bloomerang, Donorbox, WildApricot, Little Green Light |
| [`LancasterAgentic/project-management-mcp-servers`](https://github.com/LancasterAgentic/project-management-mcp-servers) | Project Management & Workspaces | 560 | Asana, Jira, Monday.com, OpenTable, Notion |
| **Total (21 Commercial Vertical Repos)** | **Commercial Vertical Index** | **16,503** | **Free core tier (subject to fair-use limits & Terms)** |

Looking to wrap a custom internal or private API? Use [`LancasterAgentic/openapi-to-mcp`](https://github.com/LancasterAgentic/openapi-to-mcp).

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

- **Zero stored business records:** Universal MCP acts as a stateless pass-through connector. Your passwords and API keys stay sealed in your workspace vault, never appear in AI chat threads, and business records are never stored at rest or used to train AI models.
- **Per-person, per-area permissions & 1-click View Only lock:** Workspace owners control **Off**, **Read**, or **Write** permissions per teammate and per software area (such as Customers, Invoices, Orders, or Inventory). Invited teammates start with access **Off** until an admin grants specific areas, and workspace owners can lock any connection or teammate to **View Only** (read-only) or disconnect any software in one click. Every action is logged in a timestamped activity timeline.
- **No HIPAA / No BAA:** Universal MCP is **not** HIPAA-compliant, is **not** PCI-DSS certified for cardholder data, and **Lancaster Agentic LLC does not sign Business Associate Agreements (BAAs)** for the free Universal MCP service. Do not connect clinical EHRs or transmit PHI, payment card numbers, or SSNs.
- **Pricing:** **Free forever** core tier for individuals and teams, with unlimited connected software, shared company connections, per-user/per-area permissions, activity history, 1-click disconnect, and no credit card required (subject to reasonable technical fair-use limits and our [Terms of Service](https://universalmcp.app/terms)).

---

## Links & Legal

- **Homepage:** [https://universalmcp.app](https://universalmcp.app)
- **Security Architecture:** [https://universalmcp.app/security](https://universalmcp.app/security)
- **Official MCP Registry:** [app.universalmcp/hub](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
- **Glama Connector Listing:** [glama.ai/mcp/connectors/app.universalmcp/hub](https://glama.ai/mcp/connectors/app.universalmcp/hub)
- **Privacy Policy:** [https://universalmcp.app/privacy](https://universalmcp.app/privacy)
- **Terms of Service:** [https://universalmcp.app/terms](https://universalmcp.app/terms)
- **Data Processing Addendum (DPA):** [https://universalmcp.app/dpa](https://universalmcp.app/dpa)
- **Subprocessors:** [https://universalmcp.app/subprocessors](https://universalmcp.app/subprocessors)
- **Acceptable Use Policy:** [https://universalmcp.app/aup](https://universalmcp.app/aup)
- **Security Contact (RFC 9116):** [https://universalmcp.app/.well-known/security.txt](https://universalmcp.app/.well-known/security.txt)
- **Contact:** `support@lancasteragentic.com` (privacy/DPA: `privacy@lancasteragentic.com`, legal/trademark takedowns: `legal@lancasteragentic.com`)

### Non-Affiliation & License Scope

Universal MCP is an independent interoperability service operated by **Lancaster Agentic LLC** (`2021 Synergy Ln, Sarasota, FL 34240, USA`) and is not affiliated with, endorsed by, or sponsored by Anthropic, OpenAI, The Linux Foundation / LF Projects, LLC, or any listed software vendor. **Model Context Protocol®** is a registered trademark of LF Projects, LLC. All third-party product names and trademarks belong to their respective owners.

The [MIT License](./LICENSE) in this repository applies solely to the documentation and example configuration files in this repository and does not grant rights to the hosted Universal MCP service or any Lancaster Agentic LLC or third-party trademarks.
