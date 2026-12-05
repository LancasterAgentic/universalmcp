# Universal MCP

[![Connect with Universal MCP](https://universalmcp.app/badge/universal-mcp.svg)](https://universalmcp.app/connect/universal-mcp)
[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/Pricing-100%25%20Free-16a34a)](https://universalmcp.app)
[![npm @universalmcp/mcp](https://img.shields.io/npm/v/@universalmcp/mcp)](https://www.npmjs.com/package/@universalmcp/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/LICENSE)

**Connect ChatGPT, Claude, Gemini, Claude Code, Cursor, VS Code, Windsurf, and other AI tools to 100,000+ clean, deduped business software tools (195,884 live catalog entries) over stateless remote Streamable HTTP MCP.**

Universal MCP gives your AI assistant live, permission-controlled access to your CRM, accounting, ERP, fundraising, helpdesk, ecommerce, project management, HR, and DevOps software in under 60 seconds, with no local runtime to install and zero stored business records.

- **Website & Live Directory (100,000+ Software Tools):** [https://universalmcp.app](https://universalmcp.app)
- **MCP Documentation & Client Setup Guides:** [https://universalmcp.app/docs/mcp](https://universalmcp.app/docs/mcp)
- **Flagship Hub Endpoint (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Dedicated Per-Software Endpoints:** `https://api.universalmcp.app/mcp/<slug>`
- **Public Directory Search MCP (No Login):** `https://universalmcp.app/mcp/directory`
- **CLI Bridge (`npm`):** `npx @universalmcp/mcp login`
- **Security & Privacy (Read-Only by Default, Zero Stored Records):** [https://universalmcp.app/security](https://universalmcp.app/security) · [https://universalmcp.app/privacy](https://universalmcp.app/privacy)
- **Authentication & Security:** OAuth 2.0 / 2.1 Dynamic Discovery (`/.well-known/oauth-protected-resource`) with bring-your-own credentials. Zero business records are stored at rest; API keys and OAuth tokens are envelope-encrypted in our vault with view-only defaults and per-user/per-area permissions.
- **Pricing:** **100% Free** for individuals and teams (unlimited software tools, shared company connections, per-user/per-area permissions, no credit card required; subject to our [Terms of Service](https://universalmcp.app/terms)).
- **Operator:** **[Lancaster Agentic LLC](https://lancasteragentic.com/)** (`2021 Synergy Ln, Sarasota, FL 34240, USA`; `support@lancasteragentic.com`)

> **Important Compliance Notice (No HIPAA / No BAA):** Universal MCP is **not** HIPAA-compliant, is **not** PCI-DSS certified for payment cardholder data, and **Lancaster Agentic LLC does not execute Business Associate Agreements (BAAs)** for the free Universal MCP service. Do **not** connect clinical EHRs or transmit Protected Health Information (PHI), patient medical records, payment card numbers, or Social Security numbers through Universal MCP.

---

## Browse All 100,000+ Software Tools (195,884 Deduped Across 22 Vertical Repositories)

Every single one of the **195,884** deduped software tools is partitioned cleanly across **22 vertical repositories** in fast-loading `40-80 KB` Markdown shards (zero truncation, 1-hop crawlable via `/blob/main/`), plus the full machine-readable TSV at [`catalog/endpoints.tsv`](https://github.com/LancasterAgentic/universalmcp/blob/main/catalog/endpoints.tsv):

| Vertical Repository | Software Tools | Shards | Featured Software |
|---|---:|---:|---|
| **[Business Operations & Specialized Verticals](https://github.com/LancasterAgentic/business-operations-mcp-servers/blob/main/README.md)** | 36,603 | 142 | Optimizely, Sentry, UptimeRobot, Amplitude |
| **[Accounting & ERP](https://github.com/LancasterAgentic/accounting-erp-mcp-servers/blob/main/README.md)** | 36,182 | 145 | Odoo, Xero, FreshBooks, SAP S/4HANA |
| **[AI & Automation](https://github.com/LancasterAgentic/ai-automation-mcp-servers/blob/main/README.md)** | 15,156 | 62 | DigiCert, Cisco PSIRT openVuln, Splashtop, Cognito Forms |
| **[Marketing & Analytics](https://github.com/LancasterAgentic/marketing-analytics-mcp-servers/blob/main/README.md)** | 13,035 | 54 | Mailchimp, Klaviyo, SparkPost, Synthesia |
| **[Manufacturing, Inventory & Automotive](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers/blob/main/README.md)** | 12,872 | 54 | Cin7 Core, Cin7 Omni, DEAR Systems, Fishbowl Inventory |
| **[DevOps & IT Security](https://github.com/LancasterAgentic/devops-security-mcp-servers/blob/main/README.md)** | 12,832 | 52 | GitHub, Okta, MySQL, GitLab |
| **[Healthcare & Practice Operations](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers/blob/main/README.md)** | 12,311 | 50 | Epic EHR, Open Dental, PointClickCare, Office Ally |
| **[E-Commerce & Retail](https://github.com/LancasterAgentic/ecommerce-mcp-servers/blob/main/README.md)** | 11,109 | 45 | Shopify, Square, Big Cartel, Ning |
| **[Legal & Compliance](https://github.com/LancasterAgentic/legal-compliance-mcp-servers/blob/main/README.md)** | 7,699 | 31 | DocuSign, Osano, Abbyy, Wondershare PDFelement |
| **[CRM & Sales](https://github.com/LancasterAgentic/crm-sales-mcp-servers/blob/main/README.md)** | 7,278 | 29 | HubSpot, Salesforce, Pipedrive, Zoho CRM |
| **[Construction & Real Estate](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers/blob/main/README.md)** | 6,200 | 26 | Procore, AccuLynx, Buildertrend, Dotloop |
| **[HR & Payroll](https://github.com/LancasterAgentic/hr-payroll-mcp-servers/blob/main/README.md)** | 5,597 | 22 | Workday, BambooHR, Greenhouse, Lever |
| **[Communications & Productivity](https://github.com/LancasterAgentic/communications-productivity-mcp-servers/blob/main/README.md)** | 3,776 | 16 | Google Calendar, Google Drive, Google Sheets, Zoom |
| **[Education & LMS](https://github.com/LancasterAgentic/education-lms-mcp-servers/blob/main/README.md)** | 3,680 | 16 | Action Network, TeacherEase, Ngp Van, Buffer |
| **[Finance & FinTech](https://github.com/LancasterAgentic/finance-fintech-mcp-servers/blob/main/README.md)** | 2,413 | 11 | Stripe, Plaid, BILL, Ramp |
| **[Hospitality & Events](https://github.com/LancasterAgentic/hospitality-events-mcp-servers/blob/main/README.md)** | 2,371 | 10 | Toast POS, Setmore, Fillout, SimplyBook.me |
| **[Data, Analytics & BI](https://github.com/LancasterAgentic/data-analytics-bi-mcp-servers/blob/main/README.md)** | 1,592 | 7 | Tableau, Snowflake, MuleSoft, Zabbix |
| **[Customer Support & Success](https://github.com/LancasterAgentic/customer-support-mcp-servers/blob/main/README.md)** | 1,552 | 7 | Zendesk, Intercom, Freshdesk, Front |
| **[Logistics & Supply Chain](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers/blob/main/README.md)** | 1,402 | 6 | Samsara, ShipStation, Stamps.com, Transifex |
| **[Field Service & Trades](https://github.com/LancasterAgentic/field-service-mcp-servers/blob/main/README.md)** | 889 | 4 | ServiceTitan, Housecall Pro, Jobber, ForeFlight |
| **[Project Management](https://github.com/LancasterAgentic/project-management-mcp-servers/blob/main/README.md)** | 855 | 4 | Trello, Asana, Airtable, ClickUp |
| **[Nonprofit & Civic](https://github.com/LancasterAgentic/nonprofit-mcp-servers/blob/main/README.md)** | 480 | 3 | WildApricot, Donorbox, Zeffy, Givebutter |

---

## Top 30 Featured Software MCP Endpoints

| Software | Category | Remote MCP Endpoint | Setup Guide |
|---|---|---|---|
| [Google Calendar](https://universalmcp.app/mcp/google-calendar) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/google-calendar` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/google-calendar) |
| [Google Drive](https://universalmcp.app/mcp/google-drive) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/google-drive` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/google-drive) |
| [Google Sheets](https://universalmcp.app/mcp/google-sheets) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/google-sheets` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/google-sheets) |
| [Zoom](https://universalmcp.app/mcp/zoom) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/zoom` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/zoom) |
| [Shopify](https://universalmcp.app/mcp/shopify) | E-Commerce & Retail | `https://api.universalmcp.app/mcp/shopify` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/shopify) |
| [GitHub](https://universalmcp.app/mcp/github) | DevOps & IT/Security | `https://api.universalmcp.app/mcp/github` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/github) |
| [Dropbox](https://universalmcp.app/mcp/dropbox) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/dropbox` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/dropbox) |
| [Stripe](https://universalmcp.app/mcp/stripe) | Finance, FinTech & Insurance | `https://api.universalmcp.app/mcp/stripe` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/stripe) |
| [Gmail](https://universalmcp.app/mcp/gmail) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/gmail` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/gmail) |
| [Zendesk](https://universalmcp.app/mcp/zendesk) | Customer Support & Success | `https://api.universalmcp.app/mcp/zendesk` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/zendesk) |
| [HubSpot](https://universalmcp.app/mcp/hubspot) | CRM & Sales | `https://api.universalmcp.app/mcp/hubspot` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/hubspot) |
| [Slack](https://universalmcp.app/mcp/slack) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/slack` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/slack) |
| [Calendly](https://universalmcp.app/mcp/calendly) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/calendly` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/calendly) |
| [Okta](https://universalmcp.app/mcp/okta) | DevOps & IT/Security | `https://api.universalmcp.app/mcp/okta` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/okta) |
| [Box](https://universalmcp.app/mcp/box) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/box` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/box) |
| [Mailchimp](https://universalmcp.app/mcp/mailchimp) | Marketing & Analytics | `https://api.universalmcp.app/mcp/mailchimp` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/mailchimp) |
| [Figma](https://universalmcp.app/mcp/figma) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/figma` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/figma) |
| [Odoo](https://universalmcp.app/mcp/odoo) | ERP & Accounting | `https://api.universalmcp.app/mcp/odoo` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/odoo) |
| [Trello](https://universalmcp.app/mcp/trello) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/trello` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/trello) |
| [MySQL](https://universalmcp.app/mcp/mysql) | DevOps & IT/Security | `https://api.universalmcp.app/mcp/mysql` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/mysql) |
| [Asana](https://universalmcp.app/mcp/asana) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/asana` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/asana) |
| [Salesforce](https://universalmcp.app/mcp/salesforce) | CRM & Sales | `https://api.universalmcp.app/mcp/salesforce` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/salesforce) |
| [Tableau](https://universalmcp.app/mcp/tableau) | AI, Data & Automation | `https://api.universalmcp.app/mcp/tableau` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/tableau) |
| [Klaviyo](https://universalmcp.app/mcp/klaviyo) | Marketing & Analytics | `https://api.universalmcp.app/mcp/klaviyo` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/klaviyo) |
| [GitLab](https://universalmcp.app/mcp/gitlab) | DevOps & IT/Security | `https://api.universalmcp.app/mcp/gitlab` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/gitlab) |
| [AWS](https://universalmcp.app/mcp/aws) | DevOps & IT/Security | `https://api.universalmcp.app/mcp/aws` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/aws) |
| [Datadog](https://universalmcp.app/mcp/datadog) | DevOps & IT/Security | `https://api.universalmcp.app/mcp/datadog` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/datadog) |
| [Intercom](https://universalmcp.app/mcp/intercom) | Customer Support & Success | `https://api.universalmcp.app/mcp/intercom` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/intercom) |
| [Airtable](https://universalmcp.app/mcp/airtable) | Collaboration & Productivity | `https://api.universalmcp.app/mcp/airtable` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/airtable) |
| [Bitbucket](https://universalmcp.app/mcp/bitbucket) | DevOps & IT/Security | `https://api.universalmcp.app/mcp/bitbucket` | [Connect to ChatGPT & Claude](https://universalmcp.app/mcp/bitbucket) |

See [`catalog/README.md`](https://github.com/LancasterAgentic/universalmcp/blob/main/catalog/README.md) for the Top 100 index and [`catalog/endpoints.tsv`](https://github.com/LancasterAgentic/universalmcp/blob/main/catalog/endpoints.tsv) for all **195,884** rows.

---

## Open Datasets & Mirrors

- **Hugging Face Dataset:** [huggingface.co/datasets/universalmcp/mcp-servers](https://huggingface.co/datasets/universalmcp/mcp-servers)
- **Kaggle Dataset:** [Universal MCP Open Catalog Dataset on Kaggle](https://www.kaggle.com/datasets/alexmyers123/universal-mcp-16893-servers)
- **AI Crawler Index:** [`llms.txt`](https://github.com/LancasterAgentic/universalmcp/blob/main/llms.txt) | [`llms-full.txt`](https://github.com/LancasterAgentic/universalmcp/blob/main/llms-full.txt)
- **Official MCP Registry:** [app.universalmcp/hub](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
