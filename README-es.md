# Universal MCP — Conecta ChatGPT, Claude y Gemini a más de 167.000 Herramientas de Software Empresarial (100% Gratis)

> 🌐 **Idiomas:** [English](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) · **Español** · [Deutsch](https://github.com/LancasterAgentic/universalmcp/blob/main/README-de.md) · [Português (BR)](https://github.com/LancasterAgentic/universalmcp/blob/main/README-pt_BR.md) · [Français](https://github.com/LancasterAgentic/universalmcp/blob/main/README-fr.md) · [日本語](https://github.com/LancasterAgentic/universalmcp/blob/main/README-ja.md)

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/Precio-100%25%20Gratis-16a34a)](https://universalmcp.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/LICENSE)

**Universal MCP** conecta **Claude, ChatGPT, Gemini, Claude Code, Cursor, VS Code y Windsurf** directamente con **167.877 herramientas de software empresarial** mediante un servidor MCP remoto sin estado (**Streamable HTTP**).

- **Directorio en vivo (167.877 herramientas):** [https://universalmcp.app](https://universalmcp.app)
- **Documentación Open-Source (GitHub Pages):** [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/)
- **Endpoint MCP principal (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Endpoints por software:** `https://api.universalmcp.app/mcp/<slug>`
- **MCP público de búsqueda (sin inicio de sesión):** `https://universalmcp.app/mcp/directory`
- **Precio:** **100% Gratis** para personas y equipos (sin tarjeta de crédito, herramientas ilimitadas).
- **Seguridad y privacidad:** Solo lectura por defecto (**Read-Only**), permisos por persona y por área, OAuth 2.1 con tus propias credenciales y **cero almacenamiento de registros empresariales**.
- **Operador:** **Lancaster Agentic LLC** (`2021 Synergy Ln, Sarasota, FL 34240, USA`; `support@lancasteragentic.com`)

> **Aviso importante de cumplimiento (Sin HIPAA / Sin BAA):** Universal MCP **no** cuenta con certificación HIPAA ni PCI-DSS, y **Lancaster Agentic LLC no firma Acuerdos de Asociado Comercial (BAA)** para el servicio gratuito Universal MCP. No conecte historias clínicas (EHR) ni transmita datos protegidos de salud (PHI), números de tarjetas de pago ni números de Seguro Social.

## Conexión rápida en 60 segundos

### Claude / ChatGPT (Conector remoto)
1. Abre **Configuración → Conectores / MCP** en Claude o ChatGPT.
2. Agrega la URL remota: `https://api.universalmcp.app/mcp`
3. Inicia sesión con OAuth 2.1 y elige exactamente qué aplicaciones puede consultar tu asistente (solo lectura por defecto).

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

## Explora los 22 repositorios verticales y más de 220 guías por subindustria

Consulta la tabla completa de los 22 repositorios verticales y más de 220 guías por sector en [`README.md`](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) o navega el índice completo en [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/).

- [Contabilidad y ERP (`accounting-erp-mcp-servers`)](https://github.com/LancasterAgentic/accounting-erp-mcp-servers)
- [CRM y Ventas (`crm-sales-mcp-servers`)](https://github.com/LancasterAgentic/crm-sales-mcp-servers)
- [Servicio de Campo y Oficios (`field-service-mcp-servers`)](https://github.com/LancasterAgentic/field-service-mcp-servers)
- [Construcción e Inmobiliaria (`construction-real-estate-mcp-servers`)](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers)
- [Comercio Electrónico y Retail (`ecommerce-mcp-servers`)](https://github.com/LancasterAgentic/ecommerce-mcp-servers)
- [Logística y Cadena de Suministro (`logistics-supply-chain-mcp-servers`)](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers)
- [Manufactura e Inventario (`manufacturing-inventory-mcp-servers`)](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers)
- [Recursos Humanos y Nómina (`hr-payroll-mcp-servers`)](https://github.com/LancasterAgentic/hr-payroll-mcp-servers)
- [Hostelería, Restaurantes y Eventos (`hospitality-events-mcp-servers`)](https://github.com/LancasterAgentic/hospitality-events-mcp-servers)
- [Legal y Cumplimiento (`legal-compliance-mcp-servers`)](https://github.com/LancasterAgentic/legal-compliance-mcp-servers)
