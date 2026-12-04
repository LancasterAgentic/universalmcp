# Universal MCP

<!-- START:LANG_BAR -->
> 🌐 **Languages:** **English** · [Español](https://github.com/LancasterAgentic/universalmcp/blob/main/README-es.md) · [Deutsch](https://github.com/LancasterAgentic/universalmcp/blob/main/README-de.md) · [Português (BR)](https://github.com/LancasterAgentic/universalmcp/blob/main/README-pt_BR.md) · [Français](https://github.com/LancasterAgentic/universalmcp/blob/main/README-fr.md) · [日本語](https://github.com/LancasterAgentic/universalmcp/blob/main/README-ja.md)
<!-- END:LANG_BAR -->

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/Pricing-100%25%20Free-16a34a)](https://universalmcp.app)
[![npm @universalmcp/mcp](https://img.shields.io/npm/v/@universalmcp/mcp)](https://www.npmjs.com/package/@universalmcp/mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/LICENSE)

**Connect ChatGPT, Claude, Gemini, Claude Code, Cursor, VS Code, Windsurf, and other AI tools to 167,877 clean, deduped business software tools over stateless remote Streamable HTTP MCP.**

Universal MCP gives your AI assistant live, permission-controlled access to your CRM, accounting, ERP, fundraising, helpdesk, ecommerce, project management, HR, and DevOps software in under 60 seconds, with no local runtime to install and zero stored business records.

- **Website & Live Directory (167,877 Tools):** [https://universalmcp.app](https://universalmcp.app)
- **Flagship Hub Endpoint (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Dedicated Per-Software Endpoints:** `https://api.universalmcp.app/mcp/<slug>`
- **Public Directory Search MCP (No Login):** `https://universalmcp.app/mcp/directory`
- **CLI Bridge (`npm`):** `npx @universalmcp/mcp login`
- **Authentication & Security:** OAuth 2.0 / 2.1 Dynamic Discovery (`/.well-known/oauth-protected-resource`) with bring-your-own credentials. Zero business records are stored at rest; API keys and OAuth tokens are envelope-encrypted in our vault with view-only defaults and per-user/per-area permissions.
- **Pricing:** **100% Free** for individuals and teams (unlimited software tools, shared company connections, per-user/per-area permissions, no credit card required; subject to our [Terms of Service](https://universalmcp.app/terms)).
- **Operator:** **[Lancaster Agentic LLC](https://lancasteragentic.com/)** (`2021 Synergy Ln, Sarasota, FL 34240, USA`; `support@lancasteragentic.com`)

> **Important Compliance Notice (No HIPAA / No BAA):** Universal MCP is **not** HIPAA-compliant, is **not** PCI-DSS certified for payment cardholder data, and **Lancaster Agentic LLC does not execute Business Associate Agreements (BAAs)** for the free Universal MCP service. Do **not** connect clinical EHRs or transmit Protected Health Information (PHI), patient medical records, payment card numbers, or Social Security numbers through Universal MCP.

---

<!-- START:PHASE12_EXPANSION -->
## Popular Hyper-Specific Business Sub-Category Guides (226 Live Niche Hubs)

Every vertical repository includes dedicated semantic `/blob/main/industries/<niche>-mcp-servers.md` guides backed by real matching tools, buyer prompts, read-only safety notes, and copy-paste MCP configs — also published as an MIT open-source static docs mirror at **[https://lancasteragentic.github.io/](https://lancasteragentic.github.io/)**:

| Business Sub-Category | Vertical Repo | Matching Tools | GitHub Guide | HTML Docs |
|---|---|---:|---|---|
| **HVAC, Plumbing & Mechanical Contractors** | [Field Service & Trades](https://github.com/LancasterAgentic/field-service-mcp-servers) | 162 | [Read Guide](https://github.com/LancasterAgentic/field-service-mcp-servers/blob/main/industries/hvac-plumbing-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/field-service/hvac-plumbing/) |
| **Roofing Contractors & Exterior Trades** | [Field Service & Trades](https://github.com/LancasterAgentic/field-service-mcp-servers) | 133 | [Read Guide](https://github.com/LancasterAgentic/field-service-mcp-servers/blob/main/industries/roofing-contractors-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/field-service/roofing-contractors/) |
| **Dental Practice Operations & Scheduling** | [Healthcare & Practice Operations](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers) | 375 | [Read Guide](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers/blob/main/industries/dental-practice-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/healthcare/dental-practice/) |
| **Veterinary Clinics & Animal Hospitals** | [Healthcare & Practice Operations](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers) | 1,687 | [Read Guide](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers/blob/main/industries/veterinary-clinics-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/healthcare/veterinary-clinics/) |
| **Construction ERP, Job Costing & GC Platforms** | [Construction & Real Estate](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers) | 1,248 | [Read Guide](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers/blob/main/industries/construction-erp-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/construction-real-estate/construction-erp/) |
| **Residential & Multifamily Property Management** | [Construction & Real Estate](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers) | 596 | [Read Guide](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers/blob/main/industries/property-management-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/construction-real-estate/property-management/) |
| **Freight Brokerage & Transportation Management (TMS)** | [Logistics & Supply Chain](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers) | 263 | [Read Guide](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers/blob/main/industries/freight-tms-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/logistics/freight-tms/) |
| **Warehouse Management (WMS) & Inventory Control** | [Logistics & Supply Chain](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers) | 737 | [Read Guide](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers/blob/main/industries/warehouse-wms-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/logistics/warehouse-wms/) |
| **Small Business Bookkeeping & Cloud Accounting** | [Accounting & ERP](https://github.com/LancasterAgentic/accounting-erp-mcp-servers) | 2,795 | [Read Guide](https://github.com/LancasterAgentic/accounting-erp-mcp-servers/blob/main/industries/small-business-bookkeeping-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/accounting-erp/small-business-bookkeeping/) |
| **Tax, CPA Firms & Practice Management** | [Accounting & ERP](https://github.com/LancasterAgentic/accounting-erp-mcp-servers) | 1,034 | [Read Guide](https://github.com/LancasterAgentic/accounting-erp-mcp-servers/blob/main/industries/tax-cpa-firms-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/accounting-erp/tax-cpa-firms/) |
| **Restaurant POS, Kitchen & Food Service** | [Hospitality, Food & Events](https://github.com/LancasterAgentic/hospitality-events-mcp-servers) | 553 | [Read Guide](https://github.com/LancasterAgentic/hospitality-events-mcp-servers/blob/main/industries/restaurant-pos-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/hospitality-events/restaurant-pos/) |
| **Hotel PMS, Resorts & Lodging Operations** | [Hospitality, Food & Events](https://github.com/LancasterAgentic/hospitality-events-mcp-servers) | 565 | [Read Guide](https://github.com/LancasterAgentic/hospitality-events-mcp-servers/blob/main/industries/hotel-pms-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/hospitality-events/hotel-pms/) |
| **Law Firm Practice & Case Management** | [Legal & Compliance](https://github.com/LancasterAgentic/legal-compliance-mcp-servers) | 893 | [Read Guide](https://github.com/LancasterAgentic/legal-compliance-mcp-servers/blob/main/industries/legal-case-management-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/legal-compliance/legal-case-management/) |
| **Church Management (ChMS) & Ministry Giving** | [Nonprofit & Fundraising](https://github.com/LancasterAgentic/nonprofit-mcp-servers) | 171 | [Read Guide](https://github.com/LancasterAgentic/nonprofit-mcp-servers/blob/main/industries/church-management-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/nonprofit/church-management/) |
| **Manufacturing MRP, BOMs & Production Planning** | [Manufacturing, Inventory & Automotive](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers) | 845 | [Read Guide](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers/blob/main/industries/manufacturing-mrp-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/manufacturing-inventory/manufacturing-mrp/) |
| **Auto Repair Shops, Tire & Collision** | [Field Service & Trades](https://github.com/LancasterAgentic/field-service-mcp-servers) | 204 | [Read Guide](https://github.com/LancasterAgentic/field-service-mcp-servers/blob/main/industries/auto-repair-shops-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/field-service/auto-repair-shops/) |
| **B2B Sales CRM & Pipeline Management** | [CRM & Sales](https://github.com/LancasterAgentic/crm-sales-mcp-servers) | 4,223 | [Read Guide](https://github.com/LancasterAgentic/crm-sales-mcp-servers/blob/main/industries/b2b-sales-crm-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/crm-sales/b2b-sales-crm/) |
| **Online Storefronts & DTC E-Commerce Platforms** | [E-Commerce & Retail](https://github.com/LancasterAgentic/ecommerce-mcp-servers) | 2,222 | [Read Guide](https://github.com/LancasterAgentic/ecommerce-mcp-servers/blob/main/industries/online-storefronts-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/ecommerce/online-storefronts/) |
| **Payroll Processing & Tax Filing** | [HR & Payroll](https://github.com/LancasterAgentic/hr-payroll-mcp-servers) | 620 | [Read Guide](https://github.com/LancasterAgentic/hr-payroll-mcp-servers/blob/main/industries/payroll-tax-filing-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/hr-payroll/payroll-tax-filing/) |
| **Helpdesk & Omnichannel Support Ticketing** | [Customer Support & Success](https://github.com/LancasterAgentic/customer-support-mcp-servers) | 516 | [Read Guide](https://github.com/LancasterAgentic/customer-support-mcp-servers/blob/main/industries/helpdesk-ticketing-mcp-servers.md) | [Docs Mirror](https://lancasteragentic.github.io/customer-support/helpdesk-ticketing/) |

## Native IDE Plugin Manifests & Machine-Readable Discovery

| Client / Standard | File in This Repository | Purpose |
|---|---|---|
| **Cursor Plugin** | [`.cursor-plugin/marketplace.json`](https://github.com/LancasterAgentic/universalmcp/blob/main/.cursor-plugin/marketplace.json) & [`.cursor/rules/universal-mcp.mdc`](https://github.com/LancasterAgentic/universalmcp/blob/main/.cursor/rules/universal-mcp.mdc) | Native Cursor plugin metadata + MCP safety rules |
| **Claude Code Plugin** | [`.claude-plugin/plugin.json`](https://github.com/LancasterAgentic/universalmcp/blob/main/.claude-plugin/plugin.json) | Native Claude Code Streamable HTTP MCP plugin config |
| **VS Code MCP** | [`vscode-mcp.json`](https://github.com/LancasterAgentic/universalmcp/blob/main/vscode-mcp.json) | Drop-in `.vscode/mcp.json` configuration |
| **MCP Server Card** | [`server-card.json`](https://github.com/LancasterAgentic/universalmcp/blob/main/server-card.json) | Mirror of `https://universalmcp.app/.well-known/mcp/server-card.json` |
| **LLM Discovery** | [`llms.txt`](https://github.com/LancasterAgentic/universalmcp/blob/main/llms.txt) & [`catalog/endpoints.tsv`](https://github.com/LancasterAgentic/universalmcp/blob/main/catalog/endpoints.tsv) | Machine-readable index of all 167,877 endpoints |
| **Open-Source Docs Mirror** | [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/) | MIT static HTML mirror + `sitemap.xml` covering all 22 verticals & 226 niches |
<!-- END:PHASE12_EXPANSION -->

---

## Browse All 167,877 Software Tools Across 22 Vertical Repositories (694 Shards)

Every single one of the **167,877** deduped software tools is partitioned cleanly across **22 vertical repositories** in fast-loading `40-80 KB` Markdown shards (zero truncation, 1-hop crawlable via `/blob/main/` links), plus the full machine-readable TSV at [`catalog/endpoints.tsv`](https://github.com/LancasterAgentic/universalmcp/blob/main/catalog/endpoints.tsv):

| Vertical Repository | Software Tools | Shards | Featured Software |
|---|---:|---:|---|
| **[Accounting & ERP](https://github.com/LancasterAgentic/accounting-erp-mcp-servers)** | 32,464 | [132 Shards](https://github.com/LancasterAgentic/accounting-erp-mcp-servers/blob/main/stacks/part-001.md) | Odoo, Xero, FreshBooks, SAP S/4HANA |
| **[Business Operations & Specialized Verticals](https://github.com/LancasterAgentic/business-operations-mcp-servers)** | 30,047 | [118 Shards](https://github.com/LancasterAgentic/business-operations-mcp-servers/blob/main/stacks/part-001.md) | WordPress, Microsoft Excel, Brave, Braze |
| **[AI & Automation](https://github.com/LancasterAgentic/ai-automation-mcp-servers)** | 12,765 | [53 Shards](https://github.com/LancasterAgentic/ai-automation-mcp-servers/blob/main/stacks/part-001.md) | DigiCert, Cisco PSIRT openVuln, Splashtop, Cognito Forms |
| **[Manufacturing, Inventory & Automotive](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers)** | 11,239 | [48 Shards](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers/blob/main/stacks/part-001.md) | Cin7 Core, Cin7 Omni, DEAR Systems, Fishbowl Inventory |
| **[Healthcare & Practice Operations](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers)** | 11,084 | [46 Shards](https://github.com/LancasterAgentic/healthcare-medical-mcp-servers/blob/main/stacks/part-001.md) | Epic EHR, Open Dental, PointClickCare, Office Ally |
| **[DevOps & IT Security](https://github.com/LancasterAgentic/devops-security-mcp-servers)** | 11,067 | [46 Shards](https://github.com/LancasterAgentic/devops-security-mcp-servers/blob/main/stacks/part-001.md) | GitHub, Okta, MySQL, GitLab |
| **[Marketing & Analytics](https://github.com/LancasterAgentic/marketing-analytics-mcp-servers)** | 10,932 | [46 Shards](https://github.com/LancasterAgentic/marketing-analytics-mcp-servers/blob/main/stacks/part-001.md) | Mailchimp, Klaviyo, SparkPost, Synthesia |
| **[E-Commerce & Retail](https://github.com/LancasterAgentic/ecommerce-mcp-servers)** | 9,284 | [38 Shards](https://github.com/LancasterAgentic/ecommerce-mcp-servers/blob/main/stacks/part-001.md) | Shopify, Square, Big Cartel, Ning |
| **[Legal & Compliance](https://github.com/LancasterAgentic/legal-compliance-mcp-servers)** | 6,673 | [28 Shards](https://github.com/LancasterAgentic/legal-compliance-mcp-servers/blob/main/stacks/part-001.md) | DocuSign, Osano, Abbyy, Wondershare PDFelement |
| **[CRM & Sales](https://github.com/LancasterAgentic/crm-sales-mcp-servers)** | 6,422 | [26 Shards](https://github.com/LancasterAgentic/crm-sales-mcp-servers/blob/main/stacks/part-001.md) | HubSpot, Salesforce, Pipedrive, Zoho CRM |
| **[Construction & Real Estate](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers)** | 5,343 | [23 Shards](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers/blob/main/stacks/part-001.md) | Procore, AccuLynx, Buildertrend, Dotloop |
| **[HR & Payroll](https://github.com/LancasterAgentic/hr-payroll-mcp-servers)** | 4,788 | [19 Shards](https://github.com/LancasterAgentic/hr-payroll-mcp-servers/blob/main/stacks/part-001.md) | Workday, BambooHR, Greenhouse, Lever |
| **[Communications & Productivity](https://github.com/LancasterAgentic/communications-productivity-mcp-servers)** | 3,276 | [14 Shards](https://github.com/LancasterAgentic/communications-productivity-mcp-servers/blob/main/stacks/part-001.md) | Google Calendar, Google Drive, Google Sheets, Zoom |
| **[Education & LMS](https://github.com/LancasterAgentic/education-lms-mcp-servers)** | 2,932 | [13 Shards](https://github.com/LancasterAgentic/education-lms-mcp-servers/blob/main/stacks/part-001.md) | Action Network, TeacherEase, Ngp Van, Instructure |
| **[Hospitality & Events](https://github.com/LancasterAgentic/hospitality-events-mcp-servers)** | 1,910 | [8 Shards](https://github.com/LancasterAgentic/hospitality-events-mcp-servers/blob/main/stacks/part-001.md) | Toast POS, Setmore, Fillout, SimplyBook.me |
| **[Finance & FinTech](https://github.com/LancasterAgentic/finance-fintech-mcp-servers)** | 1,884 | [9 Shards](https://github.com/LancasterAgentic/finance-fintech-mcp-servers/blob/main/stacks/part-001.md) | Stripe, Plaid, BILL, Ramp |
| **[Data, Analytics & BI](https://github.com/LancasterAgentic/data-analytics-bi-mcp-servers)** | 1,364 | [6 Shards](https://github.com/LancasterAgentic/data-analytics-bi-mcp-servers/blob/main/stacks/part-001.md) | Tableau, Snowflake, MuleSoft, Zabbix |
| **[Customer Support & Success](https://github.com/LancasterAgentic/customer-support-mcp-servers)** | 1,297 | [6 Shards](https://github.com/LancasterAgentic/customer-support-mcp-servers/blob/main/stacks/part-001.md) | Zendesk, Intercom, Freshdesk, Front |
| **[Logistics & Supply Chain](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers)** | 1,174 | [5 Shards](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers/blob/main/stacks/part-001.md) | Samsara, ShipStation, Stamps.com, Transifex |
| **[Field Service & Trades](https://github.com/LancasterAgentic/field-service-mcp-servers)** | 791 | [4 Shards](https://github.com/LancasterAgentic/field-service-mcp-servers/blob/main/stacks/part-001.md) | ServiceTitan, Housecall Pro, Jobber, ForeFlight |
| **[Project Management](https://github.com/LancasterAgentic/project-management-mcp-servers)** | 751 | [4 Shards](https://github.com/LancasterAgentic/project-management-mcp-servers/blob/main/stacks/part-001.md) | Trello, Asana, Airtable, ClickUp |
| **[Nonprofit & Civic](https://github.com/LancasterAgentic/nonprofit-mcp-servers)** | 390 | [2 Shards](https://github.com/LancasterAgentic/nonprofit-mcp-servers/blob/main/stacks/part-001.md) | WildApricot, Donorbox, Zeffy, Givebutter |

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

See [`catalog/README.md`](https://github.com/LancasterAgentic/universalmcp/blob/main/catalog/README.md) for the Top 100 index and [`catalog/endpoints.tsv`](https://github.com/LancasterAgentic/universalmcp/blob/main/catalog/endpoints.tsv) for all **167,877** rows.

---

## Open Datasets & Mirrors

- **Hugging Face Dataset:** [huggingface.co/datasets/universalmcp/mcp-servers](https://huggingface.co/datasets/universalmcp/mcp-servers)
- **Kaggle Dataset:** [kaggle.com/datasets/alexmyers123/universal-mcp-16893-servers](https://www.kaggle.com/datasets/alexmyers123/universal-mcp-16893-servers)
- **AI Crawler Index:** [`llms.txt`](https://github.com/LancasterAgentic/universalmcp/blob/main/llms.txt) | [`llms-full.txt`](https://github.com/LancasterAgentic/universalmcp/blob/main/llms-full.txt)
- **Official MCP Registry:** [app.universalmcp/hub](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
