import * as vscode from "vscode";

export const CONNECT_SOFTWARE_URL = "https://app.universalmcp.app/connect";
export const SETUP_GUIDE_URL = "https://universalmcp.app/agent-setup";
export const MCP_ENDPOINT_URL = "https://api.universalmcp.app/mcp";

export function buildVscodeMcpConfig(): string {
  return JSON.stringify(
    {
      servers: {
        "universal-mcp": {
          type: "http",
          url: MCP_ENDPOINT_URL
        }
      }
    },
    null,
    2
  );
}

export function buildIdeMcpServersConfig(): string {
  return JSON.stringify(
    {
      mcpServers: {
        "universal-mcp": {
          url: MCP_ENDPOINT_URL
        }
      }
    },
    null,
    2
  );
}

export function activate(context: vscode.ExtensionContext): void {
  const connectCmd = vscode.commands.registerCommand(
    "universalMcp.connectSoftware",
    async () => {
      await vscode.env.openExternal(vscode.Uri.parse(CONNECT_SOFTWARE_URL));
    }
  );

  const copyConfigCmd = vscode.commands.registerCommand(
    "universalMcp.copyServerConfig",
    async () => {
      const choice = await vscode.window.showQuickPick(
        [
          {
            label: "VS Code (.vscode/mcp.json)",
            description: "Standard VS Code Streamable HTTP MCP servers config",
            snippet: buildVscodeMcpConfig()
          },
          {
            label: "Cursor / Windsurf / Claude (mcp.json)",
            description: "mcpServers JSON snippet for Cursor, Windsurf, and compatible IDEs",
            snippet: buildIdeMcpServersConfig()
          }
        ],
        {
          placeHolder: "Choose which MCP client config snippet to copy to your clipboard"
        }
      );

      if (!choice) {
        return;
      }

      await vscode.env.clipboard.writeText(choice.snippet);
      const action = await vscode.window.showInformationMessage(
        `Copied Universal MCP config for ${choice.label} (${MCP_ENDPOINT_URL}).`,
        "Connect Software",
        "Setup Guide"
      );

      if (action === "Connect Software") {
        await vscode.env.openExternal(vscode.Uri.parse(CONNECT_SOFTWARE_URL));
      } else if (action === "Setup Guide") {
        await vscode.env.openExternal(vscode.Uri.parse(SETUP_GUIDE_URL));
      }
    }
  );

  context.subscriptions.push(connectCmd, copyConfigCmd);
}

export function deactivate(): void {
  // No background resources to clean up.
}
