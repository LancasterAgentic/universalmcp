import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { Readable } from "node:stream";
import test from "node:test";
import { fileURLToPath } from "node:url";

import {
  connectUrlFor,
  endpointFor,
  findCredentialFor,
  generateClientConfig,
  guideFor,
  openInBrowser,
  runBridge,
  runCli,
  runLogin,
  sanitizeSlug,
  saveCredentials,
} from "../bin/universalmcp.mjs";

const PKG_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function makeCapture() {
  let buf = "";
  return {
    stream: {
      write(chunk) {
        buf += String(chunk);
        return true;
      },
    },
    text: () => buf,
  };
}

test("slug sanitization and canonical URL helpers", () => {
  assert.equal(sanitizeSlug("  HubSpot!! "), "hubspot");
  assert.equal(sanitizeSlug("../../etc/passwd"), "etcpasswd");
  assert.equal(sanitizeSlug("--quick--books--"), "quick-books");
  assert.equal(endpointFor("hubspot"), "https://api.universalmcp.app/mcp/hubspot");
  assert.equal(endpointFor(""), "https://api.universalmcp.app/mcp");
  assert.equal(guideFor("hubspot"), "https://universalmcp.app/mcp/hubspot");
  assert.equal(guideFor(""), "https://universalmcp.app");
  assert.equal(connectUrlFor("hubspot"), "https://app.universalmcp.app/connect?system=hubspot");
  assert.equal(connectUrlFor(""), "https://app.universalmcp.app/connect");
});

test("client config generators cover all supported clients", () => {
  assert.deepEqual(generateClientConfig("cursor", "hubspot").config, {
    mcpServers: { "universalmcp-hubspot": { url: "https://api.universalmcp.app/mcp/hubspot" } },
  });
  assert.deepEqual(generateClientConfig("vscode", "").config, {
    servers: { universalmcp: { type: "http", url: "https://api.universalmcp.app/mcp" } },
  });
  assert.equal(
    generateClientConfig("claude-code", "stripe").command,
    "claude mcp add --transport http universalmcp-stripe https://api.universalmcp.app/mcp/stripe",
  );
  assert.deepEqual(generateClientConfig("claude-desktop", "stripe", { pkgName: "universalmcp" }).config, {
    mcpServers: { "universalmcp-stripe": { command: "npx", args: ["-y", "universalmcp", "bridge", "stripe"] } },
  });
  assert.throws(() => generateClientConfig("unknown-client", ""), /Unsupported client/);
});

test("shorthand `universalmcp <slug>` resolves live directory data and supports --json and --open", async () => {
  const out = makeCapture();
  const err = makeCapture();
  let openedUrl = null;
  const mockFetch = async () => ({
    ok: true,
    status: 200,
    async json() {
      return {
        jsonrpc: "2.0",
        id: 1,
        result: {
          content: [
            {
              type: "text",
              text: JSON.stringify({
                results: [
                  {
                    slug: "hubspot",
                    name: "HubSpot",
                    vendor: "HubSpot",
                    category: "CRM & Sales",
                    authType: "oauth2",
                    supportedStatus: "supported",
                    guideUrl: "https://universalmcp.app/mcp/hubspot",
                    markdownUrl: "https://universalmcp.app/mcp/hubspot.md",
                    mcpEndpoint: "https://api.universalmcp.app/mcp/hubspot",
                    connectUrl: "https://app.universalmcp.app/connect?system=hubspot",
                  },
                ],
              }),
            },
          ],
        },
      };
    },
  });

  const code = await runCli(["hubspot", "--json", "--open"], {
    stdout: out.stream,
    stderr: err.stream,
    fetch: mockFetch,
    openInBrowser: (u) => {
      openedUrl = u;
      return true;
    },
  });
  assert.equal(code, 0);
  assert.equal(openedUrl, "https://app.universalmcp.app/connect?system=hubspot");
  const parsed = JSON.parse(out.text());
  assert.equal(parsed.slug, "hubspot");
  assert.equal(parsed.name, "HubSpot");
  assert.equal(parsed.lookupSource, "directory");
  assert.equal(parsed.browserOpened, true);
  assert.equal(parsed.connectUrl, "https://app.universalmcp.app/connect?system=hubspot");
});

test("`connect <slug>` falls back cleanly when directory is offline", async () => {
  const out = makeCapture();
  const err = makeCapture();
  const code = await runCli(["connect", "quickbooks", "--json"], {
    stdout: out.stream,
    stderr: err.stream,
    fetch: async () => {
      throw new Error("ENOTFOUND");
    },
  });
  assert.equal(code, 0);
  const parsed = JSON.parse(out.text());
  assert.equal(parsed.slug, "quickbooks");
  assert.equal(parsed.lookupSource, "deterministic");
  assert.equal(parsed.guideUrl, "https://universalmcp.app/mcp/quickbooks");
  assert.equal(parsed.connectUrl, "https://app.universalmcp.app/connect?system=quickbooks");
});

test("`search`, `actions`, `url`, `config`, `--version`, and `--help` commands", async () => {
  const vOut = makeCapture();
  assert.equal(await runCli(["--version"], { stdout: vOut.stream }), 0);
  assert.match(vOut.text().trim(), /^\d+\.\d+\.\d+$/);

  const hOut = makeCapture();
  assert.equal(await runCli(["--help"], { stdout: hOut.stream }), 0);
  assert.match(hOut.text(), /Universal MCP CLI/);
  assert.match(hOut.text(), /100% Free/);

  const uOut = makeCapture();
  assert.equal(await runCli(["url", "stripe", "--json"], { stdout: uOut.stream }), 0);
  const uParsed = JSON.parse(uOut.text());
  assert.equal(uParsed.connectUrl, "https://app.universalmcp.app/connect?system=stripe");

  const cOut = makeCapture();
  assert.equal(await runCli(["config", "stripe", "--client", "vscode"], { stdout: cOut.stream }), 0);
  assert.equal(JSON.parse(cOut.text()).servers["universalmcp-stripe"].url, "https://api.universalmcp.app/mcp/stripe");

  const sOut = makeCapture();
  const sCode = await runCli(["search", "crm", "--limit", "2"], {
    stdout: sOut.stream,
    fetch: async () => ({
      ok: true,
      status: 200,
      async json() {
        return {
          result: {
            content: [{ type: "text", text: JSON.stringify({ results: [{ slug: "hubspot", name: "HubSpot", category: "CRM" }] }) }],
          },
        };
      },
    }),
  });
  assert.equal(sCode, 0);
  assert.match(sOut.text(), /HubSpot \(hubspot\)/);

  const aOut = makeCapture();
  const aCode = await runCli(["actions", "stripe", "invoice", "--mode", "read"], {
    stdout: aOut.stream,
    fetch: async () => ({
      ok: true,
      status: 200,
      async json() {
        return {
          result: {
            content: [{ type: "text", text: JSON.stringify({ name: "Stripe", actions: [{ mode: "read", name: "List invoices" }] }) }],
          },
        };
      },
    }),
  });
  assert.equal(aCode, 0);
  assert.match(aOut.text(), /\[read\] List invoices/);
});

test("OAuth device flow login and stdio bridge token refresh", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "umcp-cli-test-"));
  const credPath = path.join(tmpDir, "credentials.json");
  try {
    let polls = 0;
    const err = makeCapture();
    const loginRes = await runLogin("hubspot", {
      credPath,
      stderr: err.stream,
      sleep: async () => {},
      fetch: async (url) => {
        if (url.endsWith("/oauth/register")) {
          return { ok: true, status: 201, async json() { return { client_id: "cli_123" }; } };
        }
        if (url.endsWith("/oauth/device/code")) {
          return {
            ok: true,
            status: 200,
            async json() {
              return {
                device_code: "dev_abc",
                user_code: "ABCD-1234",
                verification_uri: "https://app.universalmcp.app/device",
                expires_in: 600,
                interval: 1,
              };
            },
          };
        }
        polls += 1;
        if (polls === 1) {
          return { ok: false, status: 400, async json() { return { error: "authorization_pending" }; } };
        }
        return {
          ok: true,
          status: 200,
          async json() { return { access_token: "tok_old", refresh_token: "ref_1" }; },
        };
      },
    });
    assert.equal(loginRes.ok, true);
    const saved = findCredentialFor("https://api.universalmcp.app/mcp/hubspot", credPath);
    assert.equal(saved?.access_token, "tok_old");

    // Verify bridge refreshes on 401 and forwards SSE payload
    let calls = 0;
    const out = makeCapture();
    const input = Readable.from(['{"jsonrpc":"2.0","id":7,"method":"ping"}\n']);
    await runBridge("hubspot", {
      credPath,
      input,
      output: out.stream,
      envToken: "",
      fetch: async (url, init) => {
        if (url.endsWith("/oauth/token")) {
          return {
            ok: true,
            status: 200,
            async json() { return { access_token: "tok_new", refresh_token: "ref_2" }; },
          };
        }
        calls += 1;
        if (calls === 1) {
          return { status: 401, headers: new Headers({ "www-authenticate": "Bearer" }), async text() { return ""; } };
        }
        assert.equal(init.headers.Authorization, "Bearer tok_new");
        return {
          status: 200,
          headers: new Headers({ "content-type": "text/event-stream", "mcp-session-id": "sess_9" }),
          async text() { return 'event: message\ndata: {"jsonrpc":"2.0","id":7,"result":{}}\n\n'; },
        };
      },
    });
    assert.deepEqual(JSON.parse(out.text().trim()), { jsonrpc: "2.0", id: 7, result: {} });
    assert.equal(findCredentialFor("https://api.universalmcp.app/mcp/hubspot", credPath)?.access_token, "tok_new");
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("openInBrowser absorbs async ENOENT error events and selects platform command cleanly", () => {
  const calls = [];
  const fakeSpawn = (cmd, args) => {
    calls.push({ cmd, args });
    const emitter = new EventEmitter();
    emitter.unref = () => {};
    queueMicrotask(() => emitter.emit("error", Object.assign(new Error("spawn xdg-open ENOENT"), { code: "ENOENT" })));
    return emitter;
  };

  assert.equal(openInBrowser("https://app.universalmcp.app/connect?system=hubspot", { spawn: fakeSpawn, platform: "linux" }), true);
  assert.equal(openInBrowser("https://app.universalmcp.app/connect?system=hubspot", { spawn: fakeSpawn, platform: "darwin" }), true);
  assert.equal(openInBrowser("https://app.universalmcp.app/connect?system=hubspot", { spawn: fakeSpawn, platform: "win32" }), true);
  assert.equal(openInBrowser("javascript:alert(1)", { spawn: fakeSpawn, platform: "linux" }), false);

  assert.deepEqual(calls.map((c) => c.cmd), ["xdg-open", "open", "rundll32.exe"]);
});

test("runBridge recovers when credentials appear on disk after startup without restart", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "umcp-bridge-recover-"));
  const credPath = path.join(tmpDir, "credentials.json");
  try {
    const out = makeCapture();
    const err = makeCapture();
    let requestCount = 0;
    const input = Readable.from(['{"jsonrpc":"2.0","id":11,"method":"tools/list"}\n']);

    await runBridge("hubspot", {
      credPath,
      input,
      output: out.stream,
      stderr: err.stream,
      envToken: "",
      fetch: async (_url, init) => {
        requestCount += 1;
        if (requestCount === 1) {
          assert.equal(init.headers.Authorization, undefined);
          // Simulate user running `npx universalmcp login hubspot` in another terminal before retry.
          saveCredentials(
            {
              access_token: "tok_fresh_from_login",
              client_id: "cli_999",
              resource: "https://api.universalmcp.app/mcp/hubspot",
            },
            credPath,
          );
          return { status: 401, headers: new Headers({ "www-authenticate": "Bearer" }), async text() { return ""; } };
        }
        assert.equal(init.headers.Authorization, "Bearer tok_fresh_from_login");
        return {
          status: 200,
          headers: new Headers({ "content-type": "application/json" }),
          async text() {
            return JSON.stringify({ jsonrpc: "2.0", id: 11, result: { tools: [] } });
          },
        };
      },
    });

    assert.equal(requestCount, 2);
    assert.deepEqual(JSON.parse(out.text().trim()), { jsonrpc: "2.0", id: 11, result: { tools: [] } });
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("runBridge handles non-JSON 502 HTML errors cleanly and suppresses responses to notifications", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "umcp-bridge-errors-"));
  const credPath = path.join(tmpDir, "credentials.json");
  try {
    const out = makeCapture();
    const err = makeCapture();
    let call = 0;
    const input = Readable.from([
      '{"jsonrpc":"2.0","id":21,"method":"ping"}\n',
      '{"jsonrpc":"2.0","method":"notifications/initialized"}\n',
      '{"jsonrpc":"2.0","method":"notifications/cancelled"}\n',
      '{"jsonrpc":"2.0","id":22,"method":"ping"}\n',
    ]);

    await runBridge("hubspot", {
      credPath,
      input,
      output: out.stream,
      stderr: err.stream,
      envToken: "tok_static",
      fetch: async () => {
        call += 1;
        if (call === 1) {
          return {
            status: 502,
            headers: new Headers({ "content-type": "text/html" }),
            async text() {
              return "<html><body>502 Bad Gateway</body></html>";
            },
          };
        }
        if (call === 2) {
          return {
            status: 401,
            headers: new Headers({ "www-authenticate": "Bearer" }),
            async text() {
              return "";
            },
          };
        }
        if (call === 3) {
          return {
            status: 503,
            headers: new Headers({ "content-type": "text/html" }),
            async text() {
              return "<html>Service Unavailable</html>";
            },
          };
        }
        return {
          status: 401,
          headers: new Headers({ "www-authenticate": "Bearer" }),
          async text() {
            return "";
          },
        };
      },
    });

    const lines = out.text().trim().split("\n").map((l) => JSON.parse(l));
    assert.equal(lines.length, 2, "Only requests with id should emit stdout JSON-RPC errors");
    assert.equal(lines[0].id, 21);
    assert.equal(lines[0].error.code, -32603);
    assert.match(lines[0].error.message, /Upstream HTTP 502/);
    assert.doesNotMatch(out.text(), /<html>/);
    assert.equal(lines[1].id, 22);
    assert.equal(lines[1].error.code, -32001);
    assert.match(err.text(), /dropping notification/);
    assert.match(err.text(), /Upstream HTTP 503/);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("runLogin supports --client-id / UNIVERSALMCP_CLIENT_ID and handles 400 DCR/device rejections gracefully", async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "umcp-login-p1-"));
  const credPath = path.join(tmpDir, "credentials.json");
  try {
    // 1. Anonymous DCR returning 400 invalid_client_metadata must return exit code 1 with clean stderr hint (no throw)
    const err1 = makeCapture();
    const code1 = await runCli(["login", "hubspot"], {
      credPath,
      stderr: err1.stream,
      clientId: "",
      sleep: async () => {},
      fetch: async () => ({
        ok: false,
        status: 400,
        async json() {
          return {
            error: "invalid_client_metadata",
            error_description: "device_code grant requires an operator-registered client",
          };
        },
      }),
    });
    assert.equal(code1, 1);
    assert.match(err1.text(), /invalid_client_metadata/);
    assert.match(err1.text(), /UNIVERSALMCP_CLIENT_ID/);

    // 2. Operator-registered --client-id skips /oauth/register and goes straight to /oauth/device/code
    const seenUrls = [];
    const err2 = makeCapture();
    const code2 = await runCli(["login", "hubspot", "--client-id", "op_cli_42"], {
      credPath,
      stderr: err2.stream,
      sleep: async () => {},
      fetch: async (url) => {
        seenUrls.push(url);
        if (url.endsWith("/oauth/device/code")) {
          return {
            ok: true,
            status: 200,
            async json() {
              return {
                device_code: "dev_42",
                user_code: "WXYZ-9999",
                verification_uri: "https://app.universalmcp.app/device",
                expires_in: 600,
                interval: 1,
              };
            },
          };
        }
        return {
          ok: true,
          status: 200,
          async json() {
            return { access_token: "tok_op_42" };
          },
        };
      },
    });
    assert.equal(code2, 0);
    assert.equal(seenUrls.some((u) => u.endsWith("/oauth/register")), false, "Must skip anonymous DCR when --client-id is set");
    assert.equal(seenUrls[0].endsWith("/oauth/device/code"), true);
    assert.equal(findCredentialFor("https://api.universalmcp.app/mcp/hubspot", credPath)?.access_token, "tok_op_42");

    // 3. UNIVERSALMCP_CLIENT_ID env var + 400 unauthorized_client from /oauth/device/code returns clean exit 1
    const prevEnv = process.env.UNIVERSALMCP_CLIENT_ID;
    process.env.UNIVERSALMCP_CLIENT_ID = "bad_client_id";
    try {
      const err3 = makeCapture();
      const res3 = await runLogin("hubspot", {
        credPath: path.join(tmpDir, "empty.json"),
        stderr: err3.stream,
        sleep: async () => {},
        fetch: async (url) => {
          assert.equal(url.endsWith("/oauth/device/code"), true);
          return {
            ok: false,
            status: 400,
            async json() {
              return { error: "unauthorized_client", error_description: "client not permitted for device_code" };
            },
          };
        },
      });
      assert.equal(res3.ok, false);
      assert.equal(res3.error, "unauthorized_client");
      assert.match(err3.text(), /unauthorized_client/);
      assert.match(err3.text(), /UNIVERSALMCP_TOKEN/);
    } finally {
      if (prevEnv === undefined) delete process.env.UNIVERSALMCP_CLIENT_ID;
      else process.env.UNIVERSALMCP_CLIENT_ID = prevEnv;
    }
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test("runBridge ignores primitive JSON lines, normalizes multi-line JSON-RPC, and actions prints not-found message", async () => {
  const out = makeCapture();
  const input = Readable.from(['null\n', '42\n', '{"jsonrpc":"2.0","id":31,"method":"ping"}\n']);
  await runBridge("hubspot", {
    input,
    output: out.stream,
    envToken: "tok_static",
    fetch: async () => ({
      status: 200,
      headers: new Headers({ "content-type": "application/json" }),
      async text() {
        return '{\n  "jsonrpc": "2.0",\n  "id": 31,\n  "result": {}\n}';
      },
    }),
  });
  const lines = out.text().trim().split("\n");
  assert.equal(lines.length, 1);
  assert.deepEqual(JSON.parse(lines[0]), { jsonrpc: "2.0", id: 31, result: {} });

  const actOut = makeCapture();
  const actCode = await runCli(["actions", "nonexistent-app"], {
    stdout: actOut.stream,
    fetch: async () => ({
      ok: true,
      status: 200,
      async json() {
        return {
          result: {
            content: [{ type: "text", text: JSON.stringify({ found: false, message: "Software slug not found in catalog." }) }],
          },
        };
      },
    }),
  });
  assert.equal(actCode, 0);
  assert.match(actOut.text(), /Software slug not found in catalog\./);
});

test("brand, legal, and copy guardrails across all package files", () => {
  const binBytes = fs.readFileSync(path.join(PKG_DIR, "bin", "universalmcp.mjs"));
  assert.equal(binBytes.filter((b) => b === 13).length, 0, "bin/universalmcp.mjs must use POSIX LF line endings");
  const pkg = JSON.parse(fs.readFileSync(path.join(PKG_DIR, "package.json"), "utf8"));
  assert.equal(pkg.dependencies, undefined);
  assert.equal(pkg.license, "MIT");
  assert.equal(pkg.author.name, "Lancaster Agentic LLC");
  assert.equal(pkg.author.email, "ops@universalmcp.app");

  const combined = [
    fs.readFileSync(path.join(PKG_DIR, "package.json"), "utf8"),
    fs.readFileSync(path.join(PKG_DIR, "README.md"), "utf8"),
    fs.readFileSync(path.join(PKG_DIR, "bin", "universalmcp.mjs"), "utf8"),
    fs.readFileSync(path.join(PKG_DIR, "LICENSE"), "utf8"),
  ].join("\n");

  // Required brand/legal markers
  assert.match(combined, /Lancaster Agentic LLC/);
  assert.match(combined, /100,000\+/);
  assert.match(combined, /100% Free/);

  // Banned terms (legal, copy lock, privacy, stale claims)
  for (const banned of [
    /grokbot/i,
    /16,893/,
    /16,300/,
    /\(\$0\)/,
    /\$0\/month/i,
    /1,000,000\+/,
    /\b1M\+/i,
    /2021\s+Synergy/i,
    /\bKoble\b/i,
    /\bEBMS\b/i,
    /Eagle Business Software/i,
    /zero credentials stored at rest/i,
    /raw\.githubusercontent\.com/i,
  ]) {
    assert.doesNotMatch(combined, banned, `Found banned pattern ${banned}`);
  }
});
