# Universal MCP — Verbinde ChatGPT, Claude & Gemini mit über 167.000 Business-Software-Tools (100% Kostenlos)

> 🌐 **Sprachen:** [English](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) · [Español](https://github.com/LancasterAgentic/universalmcp/blob/main/README-es.md) · **Deutsch** · [Português (BR)](https://github.com/LancasterAgentic/universalmcp/blob/main/README-pt_BR.md) · [Français](https://github.com/LancasterAgentic/universalmcp/blob/main/README-fr.md) · [日本語](https://github.com/LancasterAgentic/universalmcp/blob/main/README-ja.md)

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/Preis-100%25%20Kostenlos-16a34a)](https://universalmcp.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/LICENSE)

**Universal MCP** verbindet **Claude, ChatGPT, Gemini, Claude Code, Cursor, VS Code und Windsurf** direkt mit **167.877 Business-Software-Tools** über einen zustandslosen Remote-MCP-Server (**Streamable HTTP**).

- **Live-Verzeichnis (167.877 Tools):** [https://universalmcp.app](https://universalmcp.app)
- **Open-Source-Dokumentation (GitHub Pages):** [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/)
- **Haupt-MCP-Endpunkt (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Software-spezifische Endpunkte:** `https://api.universalmcp.app/mcp/<slug>`
- **Öffentliches Such-MCP (ohne Login):** `https://universalmcp.app/mcp/directory`
- **Preis:** **100% Kostenlos** für Einzelpersonen und Teams (keine Kreditkarte erforderlich).
- **Sicherheit & Datenschutz:** Standardmäßig **schreibgeschützt (Read-Only)**, Benutzer- und Bereichsberechtigungen, OAuth 2.1 mit eigenen Zugangsdaten und **keine Speicherung von Geschäftsdaten**.
- **Betreiber:** **Lancaster Agentic LLC** (`2021 Synergy Ln, Sarasota, FL 34240, USA`; `support@lancasteragentic.com`)

> **Wichtiger Compliance-Hinweis (Kein HIPAA / Kein BAA):** Universal MCP ist **nicht** HIPAA- oder PCI-DSS-zertifiziert, und **Lancaster Agentic LLC schließt keine Business Associate Agreements (BAAs)** für den kostenlosen Universal-MCP-Dienst ab. Verbinden Sie keine klinischen EHR-Systeme und übermitteln Sie keine geschützten Gesundheitsdaten (PHI), Zahlungskartennummern oder Sozialversicherungsnummern.

## Schnellstart in 60 Sekunden

### Claude / ChatGPT (Remote-Connector)
1. Öffne **Einstellungen → Connectors / MCP** in Claude oder ChatGPT.
2. Füge die Remote-URL hinzu: `https://api.universalmcp.app/mcp`
3. Melde dich per OAuth 2.1 an und lege fest, welche Tools deine KI lesen darf (standardmäßig Read-Only).

### Cursor / Claude Code / VS Code (`mcp.json`)
```json
{
  "mcpServers": {
    "universal-mcp": {
      "url": "https://api.universalmcp.app/mcp"
    }
  }
}
```

## Alle 22 Branchen-Repositories & über 220 Nischen-Guides entdecken

Die vollständige Übersicht aller 22 Branchen-Repositories findest du in [`README.md`](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) sowie im Open-Source-Index unter [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/).

- [Buchhaltung & ERP (`accounting-erp-mcp-servers`)](https://github.com/LancasterAgentic/accounting-erp-mcp-servers)
- [CRM & Vertrieb (`crm-sales-mcp-servers`)](https://github.com/LancasterAgentic/crm-sales-mcp-servers)
- [Außendienst & Handwerk (`field-service-mcp-servers`)](https://github.com/LancasterAgentic/field-service-mcp-servers)
- [Bauwesen & Immobilien (`construction-real-estate-mcp-servers`)](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers)
- [E-Commerce & Handel (`ecommerce-mcp-servers`)](https://github.com/LancasterAgentic/ecommerce-mcp-servers)
- [Logistik & Supply Chain (`logistics-supply-chain-mcp-servers`)](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers)
- [Fertigung & Lagerwirtschaft (`manufacturing-inventory-mcp-servers`)](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers)
- [HR & Lohnabrechnung (`hr-payroll-mcp-servers`)](https://github.com/LancasterAgentic/hr-payroll-mcp-servers)
- [DevOps & IT-Sicherheit (`devops-security-mcp-servers`)](https://github.com/LancasterAgentic/devops-security-mcp-servers)
- [Recht & Compliance (`legal-compliance-mcp-servers`)](https://github.com/LancasterAgentic/legal-compliance-mcp-servers)
