# Universal MCP — Connectez ChatGPT, Claude et Gemini à plus de 167 000 Outils Logiciels Métier (100% Gratuit)

> 🌐 **Langues :** [English](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) · [Español](https://github.com/LancasterAgentic/universalmcp/blob/main/README-es.md) · [Deutsch](https://github.com/LancasterAgentic/universalmcp/blob/main/README-de.md) · [Português (BR)](https://github.com/LancasterAgentic/universalmcp/blob/main/README-pt_BR.md) · **Français** · [日本語](https://github.com/LancasterAgentic/universalmcp/blob/main/README-ja.md)

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/Tarif-100%25%20Gratuit-16a34a)](https://universalmcp.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/LICENSE)

**Universal MCP** connecte **Claude, ChatGPT, Gemini, Claude Code, Cursor, VS Code et Windsurf** directement à **167 877 logiciels professionnels** via une passerelle MCP distante sans état (**Streamable HTTP**).

- **Annuaire en direct (167 877 outils) :** [https://universalmcp.app](https://universalmcp.app)
- **Documentation Open-Source (GitHub Pages) :** [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/)
- **Point de terminaison MCP principal (Streamable HTTP) :** `https://api.universalmcp.app/mcp`
- **Points de terminaison dédiés :** `https://api.universalmcp.app/mcp/<slug>`
- **MCP public de recherche (sans connexion) :** `https://universalmcp.app/mcp/directory`
- **Tarif :** **100% Gratuit** pour les particuliers et les équipes (sans carte bancaire).
- **Sécurité et confidentialité :** **Lecture seule par défaut (Read-Only)**, permissions par personne et par domaine, OAuth 2.1 avec vos propres identifiants et **zéro stockage de données métier**.
- **Opérateur :** **Lancaster Agentic LLC** (`2021 Synergy Ln, Sarasota, FL 34240, USA` ; `support@lancasteragentic.com`)

> **Avis important de conformité (Pas de HIPAA / Pas de BAA) :** Universal MCP n'est **pas** certifié HIPAA ni PCI-DSS, et **Lancaster Agentic LLC ne signe pas d'accord BAA** pour le service gratuit Universal MCP. Ne connectez pas de dossiers médicaux cliniques (EHR) et ne transmettez aucune donnée de santé protégée (PHI), numéro de carte bancaire ou numéro de Sécurité sociale.

## Démarrage rapide en 60 secondes

### Claude / ChatGPT (Connecteur distant)
1. Ouvrez **Paramètres → Connecteurs / MCP** dans Claude ou ChatGPT.
2. Ajoutez l'URL distante : `https://api.universalmcp.app/mcp`
3. Connectez-vous via OAuth 2.1 et choisissez précisément les applications accessibles (lecture seule par défaut).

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

## Parcourir les 22 dépôts sectoriels et plus de 220 guides métier

Consultez l'index complet dans [`README.md`](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) ou sur le portail open-source [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/).

- [Comptabilité & ERP (`accounting-erp-mcp-servers`)](https://github.com/LancasterAgentic/accounting-erp-mcp-servers)
- [CRM & Ventes (`crm-sales-mcp-servers`)](https://github.com/LancasterAgentic/crm-sales-mcp-servers)
- [Interventions & Terrain (`field-service-mcp-servers`)](https://github.com/LancasterAgentic/field-service-mcp-servers)
- [Construction & Immobilier (`construction-real-estate-mcp-servers`)](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers)
- [E-Commerce & Retail (`ecommerce-mcp-servers`)](https://github.com/LancasterAgentic/ecommerce-mcp-servers)
- [Logistique & Supply Chain (`logistics-supply-chain-mcp-servers`)](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers)
- [Industrie & Stocks (`manufacturing-inventory-mcp-servers`)](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers)
- [RH & Paie (`hr-payroll-mcp-servers`)](https://github.com/LancasterAgentic/hr-payroll-mcp-servers)
- [Hôtellerie, Restauration & Événements (`hospitality-events-mcp-servers`)](https://github.com/LancasterAgentic/hospitality-events-mcp-servers)
- [Juridique & Conformité (`legal-compliance-mcp-servers`)](https://github.com/LancasterAgentic/legal-compliance-mcp-servers)
