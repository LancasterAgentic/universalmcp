# Universal MCP — ChatGPT・Claude・Geminiを167,000以上のビジネスソフトウェアに接続（完全無料）

> 🌐 **言語:** [English](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) · [Español](https://github.com/LancasterAgentic/universalmcp/blob/main/README-es.md) · [Deutsch](https://github.com/LancasterAgentic/universalmcp/blob/main/README-de.md) · [Português (BR)](https://github.com/LancasterAgentic/universalmcp/blob/main/README-pt_BR.md) · [Français](https://github.com/LancasterAgentic/universalmcp/blob/main/README-fr.md) · **日本語**

[![Universal MCP connector](https://glama.ai/mcp/connectors/app.universalmcp/hub/badges/score.svg)](https://glama.ai/mcp/connectors/app.universalmcp/hub)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-app.universalmcp%2Fhub-2563eb)](https://registry.modelcontextprotocol.io/v0.1/servers/app.universalmcp%2Fhub/versions/latest)
[![Pricing: 100% Free](https://img.shields.io/badge/%E6%96%99%E9%87%91-100%25%20%E7%84%A1%E6%96%99-16a34a)](https://universalmcp.app)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://github.com/LancasterAgentic/universalmcp/blob/main/LICENSE)

**Universal MCP** は、**Claude、ChatGPT、Gemini、Claude Code、Cursor、VS Code、Windsurf** などのAIクライアントを、ステートレスなリモート **Streamable HTTP MCP** ゲートウェイ経由で **167,877種類のビジネスソフトウェア** に接続します。

- **ライブディレクトリ（167,877ツール）:** [https://universalmcp.app](https://universalmcp.app)
- **オープンソースドキュメント（GitHub Pages）:** [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/)
- **メインMCPエンドポイント（Streamable HTTP）:** `https://api.universalmcp.app/mcp`
- **ソフトウェア別専用エンドポイント:** `https://api.universalmcp.app/mcp/<slug>`
- **ログイン不要の公開検索MCP:** `https://universalmcp.app/mcp/directory`
- **料金:** 個人・チームともに **100%無料**（クレジットカード不要、接続ツール数無制限）。
- **セキュリティとプライバシー:** デフォルトは**読み取り専用（Read-Only）**、ユーザー単位・エリア単位の権限管理、OAuth 2.1対応、**業務データは一切保存しません**。
- **運営:** **Lancaster Agentic LLC**（`2021 Synergy Ln, Sarasota, FL 34240, USA` / `support@lancasteragentic.com`）

> **重要なコンプライアンス通知（HIPAA非対応 / BAA未締結）:** Universal MCPはHIPAAおよびPCI-DSSには準拠しておらず、**Lancaster Agentic LLCは無料版Universal MCPについてBAA（業務提携契約）を締結しません**。臨床用電子カルテ（EHR）を接続したり、保護対象保健情報（PHI）、クレジットカード番号、社会保障番号を送信しないでください。

## 60秒クイックスタート

### Claude / ChatGPT（リモートコネクタ）
1. ClaudeまたはChatGPTの **設定 → コネクタ / MCP** を開きます。
2. リモートURL `https://api.universalmcp.app/mcp` を追加します。
3. OAuth 2.1で認証し、AIに許可するソフトウェアと権限（デフォルトは読み取り専用）を選択します。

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

## 22の業種別リポジトリと220以上のサブ業種ガイド

全22業種リポジトリの詳細は [`README.md`](https://github.com/LancasterAgentic/universalmcp/blob/main/README.md) またはオープンソース・ポータル [https://lancasteragentic.github.io/](https://lancasteragentic.github.io/) をご覧ください。

- [会計・ERP (`accounting-erp-mcp-servers`)](https://github.com/LancasterAgentic/accounting-erp-mcp-servers)
- [CRM・営業 (`crm-sales-mcp-servers`)](https://github.com/LancasterAgentic/crm-sales-mcp-servers)
- [フィールドサービス (`field-service-mcp-servers`)](https://github.com/LancasterAgentic/field-service-mcp-servers)
- [建設・不動産 (`construction-real-estate-mcp-servers`)](https://github.com/LancasterAgentic/construction-real-estate-mcp-servers)
- [EC・リテール (`ecommerce-mcp-servers`)](https://github.com/LancasterAgentic/ecommerce-mcp-servers)
- [物流・サプライチェーン (`logistics-supply-chain-mcp-servers`)](https://github.com/LancasterAgentic/logistics-supply-chain-mcp-servers)
- [製造・在庫管理 (`manufacturing-inventory-mcp-servers`)](https://github.com/LancasterAgentic/manufacturing-inventory-mcp-servers)
- [人事・給与 (`hr-payroll-mcp-servers`)](https://github.com/LancasterAgentic/hr-payroll-mcp-servers)
- [飲食・ホテル・イベント (`hospitality-events-mcp-servers`)](https://github.com/LancasterAgentic/hospitality-events-mcp-servers)
- [法務・コンプライアンス (`legal-compliance-mcp-servers`)](https://github.com/LancasterAgentic/legal-compliance-mcp-servers)
