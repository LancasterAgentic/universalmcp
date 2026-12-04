# Universal MCP — Conecte ChatGPT, Claude e Gemini a mais de 167.000 Softwares Empresariais (100% Grátis)

> 🌐 **Idiomas:** [English](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) · [Español](https://github.com/LancasterAgentic/universalmcp/blob/main/README-es.md) · [Deutsch](https://github.com/LancasterAgentic/universalmcp/blob/main/README-de.md) · **Português (BR)** · [Français](https://github.com/LancasterAgentic/universalmcp/blob/main/README-fr.md) · [日本語](https://github.com/LancasterAgentic/universalmcp/blob/main/README-ja.md)

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/Pre%C3%A7o-100%25%20Gr%C3%A1tis-16a34a)](https://universalmcp.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/LICENSE)

O **Universal MCP** conecta **Claude, ChatGPT, Gemini, Claude Code, Cursor, VS Code e Windsurf** diretamente a **167.877 ferramentas de software empresarial** por meio de um gateway MCP remoto sem estado (**Streamable HTTP**).

- **Diretório ao vivo (167.877 ferramentas):** [https://universalmcp.app](https://universalmcp.app)
- **Documentação Open-Source (GitHub Pages):** [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/)
- **Endpoint MCP principal (Streamable HTTP):** `https://api.universalmcp.app/mcp`
- **Endpoints por software:** `https://api.universalmcp.app/mcp/<slug>`
- **MCP público de busca (sem login):** `https://universalmcp.app/mcp/directory`
- **Preço:** **100% Grátis** para indivíduos e equipes (sem cartão de crédito, ferramentas ilimitadas).
- **Segurança e privacidade:** **Somente leitura por padrão (Read-Only)**, permissões por pessoa e por área, OAuth 2.1 com suas próprias credenciais e **zero armazenamento de dados empresariais**.
- **Operador:** **Lancaster Agentic LLC** (`2021 Synergy Ln, Sarasota, FL 34240, USA`; `support@lancasteragentic.com`)

> **Aviso importante de conformidade (Sem HIPAA / Sem BAA):** O Universal MCP **não** possui certificação HIPAA nem PCI-DSS, e a **Lancaster Agentic LLC não assina Business Associate Agreements (BAAs)** para o serviço gratuito Universal MCP. Não conecte prontuários eletrônicos clínicos (EHR) nem transmita dados protegidos de saúde (PHI), números de cartões de pagamento ou documentos fiscais sensíveis.

## Configuração rápida em 60 segundos

### Claude / ChatGPT (Conector remoto)
1. Abra **Configurações → Conectores / MCP** no Claude ou ChatGPT.
2. Adicione a URL remota: `https://api.universalmcp.app/mcp`
3. Autentique via OAuth 2.1 e controle exatamente quais sistemas sua IA pode consultar (somente leitura por padrão).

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

## Explore os 22 repositórios verticais e mais de 220 guias por nicho

Veja o catálogo completo em [`README.md`](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) ou navegue pelo índice open-source em [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/).

- [Contabilidade e ERP (`accounting-erp-mcp-servers`)](https://github.com/LancasterAgentic/accounting-erp-mcp-servers)
- [CRM e Vendas (`crm-sales-mcp-servers`)](https://github.com/LancasterAgentic/crm-sales-mcp-servers)
- [Serviços de Campo (`field-service-mcp-servers`)](https://github.com/LancasterAgentic/field-service-mcp-servers)
- [Construção e Imobiliário (`construction-real-estate-mcp-servers`)](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers)
- [E-Commerce e Varejo (`ecommerce-mcp-servers`)](https://github.com/LancasterAgentic/ecommerce-mcp-servers)
- [Logística e Supply Chain (`logistics-supply-chain-mcp-servers`)](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers)
- [Manufatura e Estoque (`manufacturing-inventory-mcp-servers`)](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers)
- [RH e Folha de Pagamento (`hr-payroll-mcp-servers`)](https://github.com/LancasterAgentic/hr-payroll-mcp-servers)
- [Finanças e FinTech (`finance-fintech-mcp-servers`)](https://github.com/LancasterAgentic/finance-fintech-mcp-servers)
- [Marketing e Analytics (`marketing-analytics-mcp-servers`)](https://github.com/LancasterAgentic/marketing-analytics-mcp-servers)
