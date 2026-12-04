# Universal MCP

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/Pricing-100%25%20Free-16a34a)](https://universalmcp.app)
[![npm @universalmcp/mcp](https://img.shields.io/npm/v/@universalmcp/mcp)](https://www.npmjs.com/package/@universalmcp/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

**Connect ChatGPT, Claude, Gemini, Claude Code, Cursor, VS Code, Windsurf, and other AI tools to 120,607 clean, deduped business software tools over stateless remote Streamable HTTP MCP.**

Universal MCP gives your AI assistant live, permission-controlled access to your CRM, accounting, ERP, fundraising, helpdesk, ecommerce, project management, HR, and DevOps software in under 60 seconds, with no local runtime to install and zero stored business records.

- **Website & Live Directory (120,607 Tools):** [https://universalmcp.app](https://universalmcp.app)
- **Flagship Hub Endpoint (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Dedicated Per-Software Endpoints:** `https://api.universalmcp.app/mcp/<slug>`
- **Public Directory Search MCP (No Login):** `https://universalmcp.app/mcp/directory`
- **CLI Bridge (`npm`):** `npx @universalmcp/mcp login`
- **Authentication & Security:** OAuth 2.0 / 2.1 Dynamic Discovery (`/.well-known/oauth-protected-resource`) with bring-your-own credentials. Zero business records are stored at rest; API keys and OAuth tokens are envelope-encrypted in our vault with view-only defaults and per-user/per-area permissions.
- **Pricing:** **100% Free** for individuals and teams (unlimited software tools, shared company connections, per-user/per-area permissions, no credit card required; subject to our [Terms of Service](https://universalmcp.app/terms)).
- **Operator:** **[Lancaster Agentic LLC](https://lancasteragentic.com/)** (`2021 Synergy Ln, Sarasota, FL 34240, USA`; `support@lancasteragentic.com`)

> **Important Compliance Notice (No HIPAA / No BAA):** Universal MCP is **not** HIPAA-compliant, is **not** PCI-DSS certified for payment cardholder data, and **Lancaster Agentic LLC does not execute Business Associate Agreements (BAAs)** for the free Universal MCP service. Do **not** connect clinical EHRs or transmit Protected Health Information (PHI), patient medical records, payment card numbers, or Social Security numbers through Universal MCP.

---

## Browse All 120,607 Software Tools Across 22 Vertical Repositories (495 Shards)

Every single one of the **120,607** deduped software tools is partitioned cleanly across **22 vertical repositories** in fast-loading `40-80 KB` Markdown shards (zero truncation, 1-hop crawlable), plus the full machine-readable TSV at [`catalog/endpoints.tsv`](./catalog/endpoints.tsv):

| Vertical Repository | Software Tools | Shards | Featured Software |
|---|---:|---:|---|
| **[Accounting & ERP](https://github.com/LancasterAgentic/accounting-erp-mcp-servers)** | 22,669 | 91 | Odoo, Xero, FreshBooks, SAP S/4HANA |
| **[Business Operations & Specialized Verticals](https://github.com/LancasterAgentic/business-operations-mcp-servers)** | 21,675 | 84 | WordPress, Microsoft Excel, Brave, Braze |
| **[Marketing & Analytics](https://github.com/LancasterAgentic/marketing-analytics-mcp-servers)** | 8,815 | 37 | Mailchimp, Klaviyo, SparkPost, Synthesia |
| **[AI & Automation](https://github.com/LancasterAgentic/ai-automation-mcp-servers)** | 8,135 | 33 | DigiCert, Cisco PSIRT openVuln, Splashtop, Cognito Forms |
| **[Manufacturing, Inventory & Automotive](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers)** | 7,972 | 34 | Cin7 Core, Cin7 Omni, DEAR Systems, Fishbowl Inventory |
| **[DevOps & IT Security](https://github.com/LancasterAgentic/devops-security-mcp-servers)** | 7,600 | 31 | GitHub, Okta, MySQL, GitLab |
| **[Healthcare & Practice Operations](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers)** | 7,429 | 31 | Epic EHR, Open Dental, PointClickCare, Office Ally |
| **[E-Commerce & Retail](https://github.com/LancasterAgentic/ecommerce-mcp-servers)** | 6,993 | 29 | Shopify, Square, Big Cartel, Ning |
| **[Legal & Compliance](https://github.com/LancasterAgentic/legal-compliance-mcp-servers)** | 4,994 | 21 | DocuSign, Osano, Abbyy, Wondershare PDFelement |
| **[CRM & Sales](https://github.com/LancasterAgentic/crm-sales-mcp-servers)** | 4,782 | 19 | HubSpot, Salesforce, Pipedrive, Zoho CRM |
| **[Construction & Real Estate](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers)** | 4,105 | 18 | Procore, AccuLynx, Buildertrend, Dotloop |
| **[HR & Payroll](https://github.com/LancasterAgentic/hr-payroll-mcp-servers)** | 3,534 | 14 | Workday, BambooHR, Greenhouse, Lever |
| **[Communications & Productivity](https://github.com/LancasterAgentic/communications-productivity-mcp-servers)** | 2,571 | 11 | Google Calendar, Google Drive, Google Sheets, Zoom |
| **[Education & LMS](https://github.com/LancasterAgentic/education-lms-mcp-servers)** | 1,814 | 8 | Action Network, TeacherEase, Ngp Van, Instructure |
| **[Hospitality & Events](https://github.com/LancasterAgentic/hospitality-events-mcp-servers)** | 1,554 | 7 | Toast POS, Setmore, Fillout, SimplyBook.me |
| **[Finance & FinTech](https://github.com/LancasterAgentic/finance-fintech-mcp-servers)** | 1,403 | 6 | Stripe, Plaid, BILL, Ramp |
| **[Customer Support & Success](https://github.com/LancasterAgentic/customer-support-mcp-servers)** | 1,048 | 5 | Zendesk, Intercom, Freshdesk, Front |
| **[Data, Analytics & BI](https://github.com/LancasterAgentic/data-analytics-bi-mcp-servers)** | 951 | 4 | Tableau, Snowflake, MuleSoft, Zabbix |
| **[Logistics & Supply Chain](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers)** | 944 | 4 | Samsara, ShipStation, Stamps.com, Transifex |
| **[Field Service & Trades](https://github.com/LancasterAgentic/field-service-mcp-servers)** | 708 | 3 | ServiceTitan, Housecall Pro, Jobber, ForeFlight |
| **[Project Management](https://github.com/LancasterAgentic/project-management-mcp-servers)** | 632 | 3 | Trello, Asana, Airtable, ClickUp |
| **[Nonprofit & Civic](https://github.com/LancasterAgentic/nonprofit-mcp-servers)** | 279 | 2 | WildApricot, Donorbox, Zeffy, Givebutter |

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

See [`catalog/README.md`](./catalog/README.md) for the Top 100 index and [`catalog/endpoints.tsv`](./catalog/endpoints.tsv) for all **120,607** rows.

---

## Open Datasets & Mirrors

- **Hugging Face Dataset:** [huggingface.co/datasets/universalmcp/mcp-servers](https://huggingface.co/datasets/universalmcp/mcp-servers)
- **Kaggle Dataset:** [kaggle.com/datasets/alexmyers123/universal-mcp-16893-servers](https://www.kaggle.com/datasets/alexmyers123/universal-mcp-16893-servers)
- **AI Crawler Index:** [`llms.txt`](./llms.txt) | [`llms-full.txt`](./llms-full.txt)
- **Official MCP Registry:** [app.universalmcp/hub](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
