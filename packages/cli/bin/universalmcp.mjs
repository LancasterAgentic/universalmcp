#!/usr/bin/env node
/**
 * universalmcp - Zero-dependency OSS CLI & stdio-to-Streamable-HTTP bridge for Universal MCP.
 * 100% Free for individuals and teams. Operated by Lancaster Agentic LLC (ops@universalmcp.app).
 */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import readline from "node:readline";
import { fileURLToPath } from "node:url";

export const API_ORIGIN = "https://api.universalmcp.app";
export const APP_ORIGIN = "https://app.universalmcp.app";
export const SITE_URL = "https://universalmcp.app";
export const HUB_URL = `${API_ORIGIN}/mcp`;
export const DIRECTORY_MCP_URL = `${SITE_URL}/mcp/directory`;
export const DEVICE_GRANT_TYPE = "urn:ietf:params:oauth:grant-type:device_code";
const CLI_CLIENT_NAME = "Universal MCP CLI";
const DIRECTORY_TIMEOUT_MS = 8000;

export const SUPPORTED_CLIENTS = Object.freeze([
  "cursor",
  "vscode",
  "claude-desktop",
  "claude-code",
  "windsurf",
  "cline",
  "http",
]);

const RESERVED_COMMANDS = new Set([
  "help",
  "-h",
  "--help",
  "version",
  "-v",
  "--version",
  "connect",
  "search",
  "actions",
  "url",
  "config",
  "login",
  "bridge",
]);

export function readPackageMeta() {
  try {
    const pkgPath = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "package.json");
    const parsed = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
    return {
      name: typeof parsed.name === "string" ? parsed.name : "universalmcp",
      version: typeof parsed.version === "string" ? parsed.version : "1.0.0",
    };
  } catch {
    return { name: "universalmcp", version: "1.0.0" };
  }
}

export function sanitizeSlug(raw) {
  return String(raw || "")
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-{2,}/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function endpointFor(slug, apiOrigin = API_ORIGIN) {
  const s = sanitizeSlug(slug);
  const base = `${String(apiOrigin).replace(/\/+$/, "")}/mcp`;
  return s ? `${base}/${s}` : base;
}

export function guideFor(slug, siteUrl = SITE_URL) {
  const s = sanitizeSlug(slug);
  const base = String(siteUrl).replace(/\/+$/, "");
  return s ? `${base}/mcp/${s}` : base;
}

export function connectUrlFor(slug, appOrigin = APP_ORIGIN) {
  const s = sanitizeSlug(slug);
  const base = `${String(appOrigin).replace(/\/+$/, "")}/connect`;
  return s ? `${base}?system=${encodeURIComponent(s)}` : base;
}

export function generateClientConfig(client = "cursor", slug = "", opts = {}) {
  const apiOrigin = opts.apiOrigin || API_ORIGIN;
  const pkgName = opts.pkgName || readPackageMeta().name;
  const s = sanitizeSlug(slug);
  const endpoint = endpointFor(s, apiOrigin);
  const key = s ? `universalmcp-${s}` : "universalmcp";
  const c = String(client || "cursor").trim().toLowerCase();

  if (c === "claude-code") {
    return {
      format: "command",
      command: `claude mcp add --transport http ${key} ${endpoint}`,
    };
  }
  if (c === "claude-desktop") {
    const bridgeArgs = s ? ["-y", pkgName, "bridge", s] : ["-y", pkgName, "bridge"];
    return {
      format: "json",
      config: {
        mcpServers: {
          [key]: {
            command: "npx",
            args: bridgeArgs,
          },
        },
      },
    };
  }
  if (c === "vscode") {
    return {
      format: "json",
      config: {
        servers: {
          [key]: {
            type: "http",
            url: endpoint,
          },
        },
      },
    };
  }
  if (c === "cursor" || c === "cline" || c === "windsurf" || c === "http") {
    return {
      format: "json",
      config: {
        mcpServers: {
          [key]: {
            url: endpoint,
          },
        },
      },
    };
  }
  throw new Error(`Unsupported client "${client}". Supported: ${SUPPORTED_CLIENTS.join(", ")}`);
}

export async function callDirectoryTool(name, args, opts = {}) {
  const directoryUrl = opts.directoryUrl || DIRECTORY_MCP_URL;
  const fetchImpl = opts.fetch || fetch;
  const timeoutMs = Number(opts.timeoutMs) > 0 ? Number(opts.timeoutMs) : DIRECTORY_TIMEOUT_MS;
  const signal = typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
    ? AbortSignal.timeout(timeoutMs)
    : undefined;

  const res = await fetchImpl(directoryUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "User-Agent": `universalmcp-cli/${readPackageMeta().version}`,
    },
    body: JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "tools/call",
      params: { name, arguments: args },
    }),
    ...(signal ? { signal } : {}),
  });

  if (!res.ok) {
    throw new Error(`Directory lookup failed (HTTP ${res.status})`);
  }
  const envelope = await res.json();
  if (envelope?.error) {
    throw new Error(envelope.error.message || "Directory MCP returned an error");
  }
  const text = envelope?.result?.content?.[0]?.text;
  if (typeof text === "string") {
    try {
      return JSON.parse(text);
    } catch {
      return { raw: text };
    }
  }
  return envelope?.result ?? {};
}

export async function searchDirectory(query, opts = {}) {
  const cleaned = String(query || "").trim();
  if (!cleaned) throw new Error("Search query is required.");
  const limit = Math.max(1, Math.min(25, Number(opts.limit) || 5));
  const args = { query: cleaned, limit };
  if (opts.category) args.category = String(opts.category).trim();
  return callDirectoryTool("search_software", args, opts);
}

export async function getSoftwareActions(slug, opts = {}) {
  const s = sanitizeSlug(slug);
  if (!s) throw new Error("A valid software slug is required (e.g. hubspot, quickbooks, stripe).");
  const args = { slug: s };
  if (opts.query) args.query = String(opts.query).trim();
  if (opts.mode === "read" || opts.mode === "write") args.mode = opts.mode;
  return callDirectoryTool("get_software_actions", args, opts);
}

export async function resolveConnectInfo(rawQuery, opts = {}) {
  const query = String(rawQuery || "").trim();
  const fallbackSlug = sanitizeSlug(query);
  let match = null;
  let lookupSource = "deterministic";

  if (query && opts.offline !== true) {
    try {
      const data = await searchDirectory(query, { ...opts, limit: 3 });
      const results = Array.isArray(data?.results) ? data.results : [];
      if (results.length > 0) {
        match =
          results.find((r) => sanitizeSlug(r.slug) === fallbackSlug) ||
          results[0];
        lookupSource = "directory";
      }
    } catch {
      // Offline or transient directory error: gracefully fall back to deterministic URLs.
    }
  }

  const slug = sanitizeSlug(match?.slug || fallbackSlug);
  const endpoint = match?.mcpEndpoint || endpointFor(slug, opts.apiOrigin);
  const guideUrl = match?.guideUrl || guideFor(slug, opts.siteUrl);
  const connectUrl = match?.connectUrl || connectUrlFor(slug, opts.appOrigin);
  const markdownUrl = match?.markdownUrl || (slug ? `${(opts.siteUrl || SITE_URL).replace(/\/+$/, "")}/mcp/${slug}.md` : `${(opts.siteUrl || SITE_URL).replace(/\/+$/, "")}/docs/mcp.md`);

  return {
    slug: slug || null,
    name: match?.name || (slug || "Universal MCP Flagship Hub"),
    vendor: match?.vendor || null,
    category: match?.category || null,
    authType: match?.authType || null,
    supportedStatus: match?.supportedStatus || null,
    endpoint,
    hubEndpoint: endpointFor("", opts.apiOrigin),
    guideUrl,
    markdownUrl,
    connectUrl,
    lookupSource,
  };
}

export function openInBrowser(url, opts = {}) {
  let parsed;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  if (parsed.protocol !== "https:") return false;
  const spawnImpl = opts.spawn || spawn;
  const platform = opts.platform || process.platform;
  const href = parsed.toString();
  const [cmd, args] =
    platform === "darwin"
      ? ["open", [href]]
      : platform === "win32"
        ? ["rundll32.exe", ["url.dll,FileProtocolHandler", href]]
        : ["xdg-open", [href]];
  try {
    const child = spawnImpl(cmd, args, { detached: true, stdio: "ignore" });
    child?.on?.("error", () => {});
    child?.unref?.();
    return true;
  } catch {
    return false;
  }
}

export function defaultCredentialsPath() {
  return path.join(os.homedir(), ".universalmcp", "credentials.json");
}

export function loadCredentials(credPath = defaultCredentialsPath()) {
  try {
    const raw = fs.readFileSync(credPath, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) return parsed;
  } catch {
    // Missing or unreadable credentials file
  }
  return null;
}

export function saveCredentials(entry, credPath = defaultCredentialsPath()) {
  const dir = path.dirname(credPath);
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  try {
    fs.chmodSync(dir, 0o700);
  } catch {
    // Best-effort on platforms without POSIX chmod
  }
  const existing = loadCredentials(credPath) || {};
  const resources =
    existing.resources && typeof existing.resources === "object" && !Array.isArray(existing.resources)
      ? { ...existing.resources }
      : {};
  if (typeof existing.resource === "string" && typeof existing.access_token === "string" && !resources[existing.resource]) {
    resources[existing.resource] = {
      access_token: existing.access_token,
      ...(typeof existing.refresh_token === "string" ? { refresh_token: existing.refresh_token } : {}),
      ...(typeof existing.client_id === "string" ? { client_id: existing.client_id } : {}),
      resource: existing.resource,
    };
  }
  const cleanEntry = {
    access_token: entry.access_token,
    ...(entry.refresh_token ? { refresh_token: entry.refresh_token } : {}),
    client_id: entry.client_id,
    resource: entry.resource,
  };
  resources[cleanEntry.resource] = cleanEntry;
  const payload = JSON.stringify({ ...cleanEntry, resources }, null, 2) + "\n";
  const tmpPath = `${credPath}.${process.pid}.tmp`;
  fs.writeFileSync(tmpPath, payload, { encoding: "utf8", mode: 0o600 });
  try {
    fs.chmodSync(tmpPath, 0o600);
  } catch {
    // Best-effort on platforms without POSIX chmod
  }
  fs.renameSync(tmpPath, credPath);
  try {
    fs.chmodSync(credPath, 0o600);
  } catch {
    // Best-effort on platforms without POSIX chmod
  }
  return cleanEntry;
}

export function findCredentialFor(target, credPath = defaultCredentialsPath()) {
  const creds = loadCredentials(credPath);
  if (!creds) return null;
  const byResource = creds.resources && typeof creds.resources === "object" ? creds.resources : {};
  if (byResource[target] && typeof byResource[target].access_token === "string") return byResource[target];
  if (creds.resource === target && typeof creds.access_token === "string") return creds;
  return null;
}

function cachedClientId(credPath) {
  const creds = loadCredentials(credPath);
  return typeof creds?.client_id === "string" && creds.client_id.length > 0 ? creds.client_id : null;
}

export function printHelp(stdout = process.stdout) {
  const meta = readPackageMeta();
  const inv = meta.name === "universalmcp" ? "npx universalmcp" : `npx ${meta.name}`;
  stdout.write(`Universal MCP CLI (${meta.name} v${meta.version})
100% Free for individuals and teams | 100,000+ software tools over remote Streamable HTTP MCP

Usage:
  ${inv} <software> [--open] [--json]               Quick connect info & MCP config for a software tool
  ${inv} connect [slug] [--open] [--json]           Print MCP endpoint, guide, connect link & config
  ${inv} search <query> [--limit N] [--json]        Search the live Universal MCP directory (no login)
  ${inv} actions <slug> [query] [--mode read|write] Inspect available actions & permission areas
  ${inv} config [slug] [--client <name>]            Generate MCP config (${SUPPORTED_CLIENTS.join(", ")})
  ${inv} url [slug] [--json]                        Print remote MCP endpoint, guide & connect URL
  ${inv} login [slug] [--client-id <id>]            Sign in via OAuth 2.0 Device Flow (RFC 8628)
  ${inv} bridge [slug]                              Run stdio-to-Streamable-HTTP MCP bridge

Examples:
  ${inv} hubspot
  ${inv} connect quickbooks --open
  ${inv} search "accounting" --limit 5
  ${inv} actions stripe invoice --mode read
  ${inv} config hubspot --client vscode
  ${inv} login

Flagship Hub:  ${HUB_URL}
Connect UI:    ${APP_ORIGIN}/connect
Docs & AI Index: ${SITE_URL}/docs/mcp | ${SITE_URL}/llms.txt
Website:       ${SITE_URL}
Operator:      Lancaster Agentic LLC (MIT License)
`);
}

async function registerCliClient(apiOrigin, fetchImpl) {
  const res = await fetchImpl(`${apiOrigin}/oauth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      client_name: CLI_CLIENT_NAME,
      grant_types: [DEVICE_GRANT_TYPE, "refresh_token"],
      token_endpoint_auth_method: "none",
    }),
  });
  const body = await res.json().catch(() => null);
  if (!res.ok || !body || typeof body.client_id !== "string") {
    return {
      ok: false,
      status: res.status,
      error: body?.error || `http_${res.status}`,
      description: body?.error_description || "",
    };
  }
  return { ok: true, clientId: body.client_id };
}

async function startDeviceAuth(apiOrigin, clientId, resource, fetchImpl) {
  const form = new URLSearchParams({
    client_id: clientId,
    scope: "mcp",
    resource,
  });
  const res = await fetchImpl(`${apiOrigin}/oauth/device/code`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
    body: form.toString(),
  });
  const body = await res.json().catch(() => null);
  return { status: res.status, ok: res.ok, body };
}

function writeDeviceFlowHint(stderr, resource) {
  stderr.write(
    `Hint: Pass an operator-registered client ID via --client-id <id> or UNIVERSALMCP_CLIENT_ID, set UNIVERSALMCP_TOKEN for stdio bridge auth, or connect directly via Streamable HTTP OAuth 2.1 (${resource}).\n`,
  );
}

export async function runLogin(slug = "", opts = {}) {
  const apiOrigin = String(opts.apiOrigin || API_ORIGIN).replace(/\/+$/, "");
  const credPath = opts.credPath || defaultCredentialsPath();
  const fetchImpl = opts.fetch || fetch;
  const sleep = opts.sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
  const stderr = opts.stderr || process.stderr;
  const now = opts.now || Date.now;
  const resource = endpointFor(slug, apiOrigin);
  const inv = readPackageMeta().name === "universalmcp" ? "npx universalmcp" : `npx ${readPackageMeta().name}`;
  const explicitClientId = String(
    opts.clientId !== undefined ? opts.clientId : process.env.UNIVERSALMCP_CLIENT_ID || "",
  ).trim();

  let clientId = explicitClientId || cachedClientId(credPath);
  const usedCached = !explicitClientId && Boolean(clientId);
  if (!clientId) {
    let reg;
    try {
      reg = await registerCliClient(apiOrigin, fetchImpl);
    } catch (e) {
      stderr.write(`Could not start sign-in (network error during client registration: ${e.message}).\n`);
      writeDeviceFlowHint(stderr, resource);
      return { ok: false, error: "network_error" };
    }
    if (!reg.ok) {
      const desc = reg.description ? `: ${reg.description}` : "";
      stderr.write(`Could not start sign-in (${reg.error}${desc}).\n`);
      writeDeviceFlowHint(stderr, resource);
      return { ok: false, error: reg.error };
    }
    clientId = reg.clientId;
  }

  let started;
  try {
    started = await startDeviceAuth(apiOrigin, clientId, resource, fetchImpl);
    if (usedCached && started.status === 401 && started.body?.error === "invalid_client") {
      const reg = await registerCliClient(apiOrigin, fetchImpl);
      if (!reg.ok) {
        const desc = reg.description ? `: ${reg.description}` : "";
        stderr.write(`Could not start sign-in (${reg.error}${desc}).\n`);
        writeDeviceFlowHint(stderr, resource);
        return { ok: false, error: reg.error };
      }
      clientId = reg.clientId;
      started = await startDeviceAuth(apiOrigin, clientId, resource, fetchImpl);
    }
  } catch (e) {
    stderr.write(`Could not start sign-in (network error: ${e.message}).\n`);
    writeDeviceFlowHint(stderr, resource);
    return { ok: false, error: "network_error" };
  }

  if (!started.ok || !started.body?.device_code || !started.body?.user_code) {
    const errCode = started.body?.error || `HTTP ${started.status}`;
    const desc = started.body?.error_description ? `: ${started.body.error_description}` : "";
    stderr.write(`Could not start sign-in (${errCode}${desc}).\n`);
    writeDeviceFlowHint(stderr, resource);
    return { ok: false, error: errCode };
  }

  const { device_code, user_code, verification_uri, verification_uri_complete } = started.body;
  const expiresIn = Number(started.body.expires_in) > 0 ? Number(started.body.expires_in) : 600;
  let intervalSec = Number(started.body.interval) > 0 ? Number(started.body.interval) : 5;
  const deadline = now() + expiresIn * 1000;

  stderr.write("\nTo sign in to Universal MCP, open this URL in your browser:\n");
  stderr.write(`  ${verification_uri_complete || verification_uri}\n\n`);
  stderr.write(`Or visit:  ${verification_uri}\n`);
  stderr.write(`Code:      ${user_code}\n\n`);
  stderr.write("Waiting for confirmation in your browser...\n");

  while (now() < deadline) {
    await sleep(intervalSec * 1000);
    if (now() >= deadline) break;

    const form = new URLSearchParams({
      grant_type: DEVICE_GRANT_TYPE,
      client_id: clientId,
      device_code,
      resource,
    });
    let res;
    let body;
    try {
      res = await fetchImpl(`${apiOrigin}/oauth/token`, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
        body: form.toString(),
      });
      body = await res.json().catch(() => null);
    } catch (e) {
      stderr.write(`Network error while waiting for sign-in (${e.message}). Retrying...\n`);
      continue;
    }

    if (res.ok && body && typeof body.access_token === "string") {
      saveCredentials(
        {
          access_token: body.access_token,
          refresh_token: typeof body.refresh_token === "string" ? body.refresh_token : undefined,
          client_id: clientId,
          resource,
        },
        credPath,
      );
      stderr.write(`Signed in to ${resource}.\nCredentials saved to ${credPath}\n`);
      return { ok: true, resource, credPath };
    }

    const err = body?.error;
    if (err === "authorization_pending") continue;
    if (err === "slow_down") {
      intervalSec += 5;
      continue;
    }
    if (err === "access_denied") {
      stderr.write("Sign-in cancelled in browser.\n");
      return { ok: false, error: "access_denied" };
    }
    if (err === "expired_token") {
      stderr.write(`This sign-in code expired. Run \`${inv} login\` again.\n`);
      return { ok: false, error: "expired_token" };
    }
    stderr.write(`Sign-in failed (${err || `HTTP ${res.status}`}).\n`);
    return { ok: false, error: err || `http_${res.status}` };
  }

  stderr.write(`This sign-in code expired. Run \`${inv} login\` again.\n`);
  return { ok: false, error: "expired_token" };
}

async function refreshStoredToken(cred, apiOrigin, credPath, fetchImpl) {
  if (!cred || typeof cred.refresh_token !== "string" || typeof cred.client_id !== "string") return null;
  const form = new URLSearchParams({
    grant_type: "refresh_token",
    client_id: cred.client_id,
    refresh_token: cred.refresh_token,
    ...(cred.resource ? { resource: cred.resource } : {}),
  });
  try {
    const res = await fetchImpl(`${apiOrigin}/oauth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded", Accept: "application/json" },
      body: form.toString(),
    });
    const body = await res.json().catch(() => null);
    if (!res.ok || !body || typeof body.access_token !== "string") return null;
    return saveCredentials(
      {
        access_token: body.access_token,
        refresh_token: typeof body.refresh_token === "string" ? body.refresh_token : cred.refresh_token,
        client_id: cred.client_id,
        resource: cred.resource || `${apiOrigin}/mcp`,
      },
      credPath,
    );
  } catch {
    return null;
  }
}

export async function runBridge(slug = "", opts = {}) {
  const apiOrigin = String(opts.apiOrigin || API_ORIGIN).replace(/\/+$/, "");
  const target = endpointFor(slug, apiOrigin);
  const credPath = opts.credPath || defaultCredentialsPath();
  const fetchImpl = opts.fetch || fetch;
  const input = opts.input || process.stdin;
  const output = opts.output || process.stdout;
  const stderr = opts.stderr || process.stderr;
  const envToken = opts.envToken !== undefined ? opts.envToken : process.env.UNIVERSALMCP_TOKEN || "";
  const inv = readPackageMeta().name === "universalmcp" ? "npx universalmcp" : `npx ${readPackageMeta().name}`;

  let storedCred = envToken ? null : findCredentialFor(target, credPath);
  let token = envToken || storedCred?.access_token || "";
  let sessionId = "";
  const rl = readline.createInterface({ input, crlfDelay: Infinity });

  const postLine = async (trimmed) => {
    const headers = {
      "Content-Type": "application/json",
      Accept: "application/json, text/event-stream",
    };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    if (sessionId) headers["Mcp-Session-Id"] = sessionId;
    return fetchImpl(target, { method: "POST", headers, body: trimmed });
  };

  for await (const line of rl) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch {
      continue;
    }
    if (!parsed || typeof parsed !== "object") continue;

    try {
      let res = await postLine(trimmed);
      let sid = res.headers.get("mcp-session-id");
      if (sid) sessionId = sid;

      if (res.status === 401 && !envToken) {
        const latest = findCredentialFor(target, credPath);
        if (latest && latest.access_token && latest.access_token !== token) {
          res.body?.cancel?.().catch(() => {});
          storedCred = latest;
          token = latest.access_token;
          res = await postLine(trimmed);
          sid = res.headers.get("mcp-session-id");
          if (sid) sessionId = sid;
        }
        if (res.status === 401) {
          const toRefresh = latest?.refresh_token ? latest : storedCred;
          if (toRefresh?.refresh_token) {
            const refreshed = await refreshStoredToken(toRefresh, apiOrigin, credPath, fetchImpl);
            if (refreshed) {
              res.body?.cancel?.().catch(() => {});
              storedCred = refreshed;
              token = refreshed.access_token;
              res = await postLine(trimmed);
              sid = res.headers.get("mcp-session-id");
              if (sid) sessionId = sid;
            } else {
              storedCred = null;
              token = "";
            }
          }
        }
      }

      if (res.status === 401) {
        res.body?.cancel?.().catch(() => {});
        if (parsed.id !== undefined) {
          const meta = res.headers.get("www-authenticate") || "";
          const loginHint = sanitizeSlug(slug) ? `${inv} login ${sanitizeSlug(slug)}` : `${inv} login`;
          const err = {
            jsonrpc: "2.0",
            id: parsed.id,
            error: {
              code: -32001,
              message: `Authentication required for ${target}. Run \`${loginHint}\` to sign in, connect natively via Streamable HTTP OAuth 2.1, or set UNIVERSALMCP_TOKEN. (${meta})`,
            },
          };
          output.write(JSON.stringify(err) + "\n");
        } else {
          stderr.write(`Authentication required for ${target} (dropping notification).\n`);
        }
        continue;
      }

      const ct = (res.headers.get("content-type") || "").toLowerCase();
      const body = await res.text();
      if (ct.includes("text/event-stream")) {
        for (const chunk of body.split(/\r?\n/)) {
          if (chunk.startsWith("data:")) {
            const payload = chunk.slice(5).trim();
            if (payload) {
              try {
                const parsedEvent = JSON.parse(payload);
                output.write(JSON.stringify(parsedEvent) + "\n");
              } catch {
                stderr.write(`Ignoring non-JSON SSE data from ${target}\n`);
              }
            }
          }
        }
        continue;
      }

      const trimmedBody = body.trim();
      if (trimmedBody) {
        let parsedBody;
        let isJsonRpc = false;
        try {
          parsedBody = JSON.parse(trimmedBody);
          isJsonRpc =
            (parsedBody !== null && typeof parsedBody === "object" && parsedBody.jsonrpc === "2.0") ||
            (Array.isArray(parsedBody) &&
              parsedBody.every((item) => item !== null && typeof item === "object" && item.jsonrpc === "2.0"));
        } catch {
          isJsonRpc = false;
        }
        if (isJsonRpc) {
          output.write(JSON.stringify(parsedBody) + "\n");
          continue;
        }
      }

      const isErrorStatus = res.status >= 400;
      if (isErrorStatus || trimmedBody) {
        const reason = isErrorStatus
          ? `Upstream HTTP ${res.status} from ${target}`
          : `Unexpected non-JSON response (HTTP ${res.status}) from ${target}`;
        if (parsed.id !== undefined) {
          output.write(
            JSON.stringify({
              jsonrpc: "2.0",
              id: parsed.id,
              error: { code: -32603, message: reason },
            }) + "\n",
          );
        } else {
          stderr.write(`${reason}\n`);
        }
      }
    } catch (e) {
      if (parsed.id !== undefined) {
        output.write(
          JSON.stringify({
            jsonrpc: "2.0",
            id: parsed.id,
            error: { code: -32603, message: `Upstream error contacting ${target}: ${e.message}` },
          }) + "\n",
        );
      }
    }
  }
}

export function parseFlags(argv) {
  const positional = [];
  const flags = {};
  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === "--json" || token === "--open" || token === "--offline") {
      flags[token.slice(2)] = true;
    } else if (
      token === "--client" ||
      token === "--client-id" ||
      token === "--limit" ||
      token === "--category" ||
      token === "--mode" ||
      token === "--slug"
    ) {
      const next = argv[i + 1];
      if (next && !next.startsWith("--")) {
        flags[token.slice(2)] = next;
        i += 1;
      }
    } else if (token.startsWith("--") && token.includes("=")) {
      const eq = token.indexOf("=");
      flags[token.slice(2, eq)] = token.slice(eq + 1);
    } else {
      positional.push(token);
    }
  }
  return { positional, flags };
}

export async function runCli(argv, opts = {}) {
  const stdout = opts.stdout || process.stdout;
  const stderr = opts.stderr || process.stderr;
  const { positional, flags } = parseFlags(argv);
  const first = positional[0] || "";
  const lower = first.toLowerCase();

  if (!first || lower === "help" || lower === "-h" || lower === "--help") {
    printHelp(stdout);
    return 0;
  }

  if (lower === "version" || lower === "-v" || lower === "--version") {
    stdout.write(`${readPackageMeta().version}\n`);
    return 0;
  }

  if (lower === "login") {
    const loginOpts = flags["client-id"] !== undefined ? { ...opts, clientId: flags["client-id"] } : opts;
    const res = await runLogin(positional[1] || flags.slug || "", loginOpts);
    return res.ok ? 0 : 1;
  }

  if (lower === "bridge") {
    await runBridge(positional[1] || flags.slug || "", opts);
    return 0;
  }

  if (lower === "url") {
    const slug = sanitizeSlug(positional[1] || flags.slug || "");
    const payload = {
      slug: slug || null,
      endpoint: endpointFor(slug, opts.apiOrigin),
      guideUrl: guideFor(slug, opts.siteUrl),
      connectUrl: connectUrlFor(slug, opts.appOrigin),
    };
    if (flags.json) {
      stdout.write(JSON.stringify(payload, null, 2) + "\n");
    } else {
      stdout.write(`Endpoint: ${payload.endpoint}\n`);
      stdout.write(`Guide:    ${payload.guideUrl}\n`);
      stdout.write(`Connect:  ${payload.connectUrl}\n`);
    }
    return 0;
  }

  if (lower === "config") {
    const slug = sanitizeSlug(positional[1] || flags.slug || "");
    const client = flags.client || "cursor";
    try {
      const generated = generateClientConfig(client, slug, opts);
      if (generated.format === "command") {
        stdout.write(`${generated.command}\n`);
      } else {
        stdout.write(JSON.stringify(generated.config, null, 2) + "\n");
      }
      return 0;
    } catch (e) {
      stderr.write(`Error: ${e.message}\n`);
      return 1;
    }
  }

  if (lower === "search") {
    const query = positional.slice(1).join(" ").trim();
    if (!query) {
      stderr.write("Usage: universalmcp search <query> [--limit N] [--category <name>] [--json]\n");
      return 1;
    }
    try {
      const data = await searchDirectory(query, {
        ...opts,
        limit: flags.limit,
        category: flags.category,
      });
      if (flags.json) {
        stdout.write(JSON.stringify(data, null, 2) + "\n");
        return 0;
      }
      const results = Array.isArray(data?.results) ? data.results : [];
      if (results.length === 0) {
        stdout.write(`No software matches found for "${query}". Browse all 100,000+ tools at ${SITE_URL}\n`);
        return 0;
      }
      stdout.write(`Universal MCP Directory matches for "${query}" (${results.length} shown):\n\n`);
      for (const r of results) {
        const metaParts = [r.category, r.authType ? `auth: ${r.authType}` : null].filter(Boolean).join(" | ");
        stdout.write(`- ${r.name} (${r.slug})${metaParts ? ` — ${metaParts}` : ""}\n`);
        stdout.write(`  Guide:    ${r.guideUrl || guideFor(r.slug)}\n`);
        stdout.write(`  Endpoint: ${r.mcpEndpoint || endpointFor(r.slug)}\n`);
        stdout.write(`  Connect:  ${r.connectUrl || connectUrlFor(r.slug)}\n`);
      }
      return 0;
    } catch (e) {
      stderr.write(`Error: ${e.message}\n`);
      return 1;
    }
  }

  if (lower === "actions") {
    const slug = sanitizeSlug(positional[1] || flags.slug || "");
    const query = positional.slice(2).join(" ").trim();
    if (!slug) {
      stderr.write("Usage: universalmcp actions <slug> [query] [--mode read|write] [--json]\n");
      return 1;
    }
    try {
      const data = await getSoftwareActions(slug, { ...opts, query, mode: flags.mode });
      if (flags.json) {
        stdout.write(JSON.stringify(data, null, 2) + "\n");
        return 0;
      }
      if (data?.found === false && typeof data?.message === "string") {
        stdout.write(`${data.message}\n`);
        return 0;
      }
      const title = data?.software || data?.name || slug;
      const catSuffix = data?.category ? ` — ${data.category}` : "";
      stdout.write(`Actions for ${title}${title.toLowerCase() !== slug ? ` (${slug})` : ""}${catSuffix}:\n`);
      const actions = Array.isArray(data?.actions) ? data.actions : [];
      if (actions.length === 0) {
        stdout.write(`No filtered actions returned. View full setup guide: ${guideFor(slug)}\n`);
        return 0;
      }
      for (const a of actions) {
        const mode = a.mode || a.access || "";
        const label = a.name || a.action || a.summary || JSON.stringify(a);
        const area = a.area ? ` (${a.area})` : "";
        stdout.write(`- ${mode ? `[${mode}] ` : ""}${label}${area}\n`);
      }
      stdout.write(`\nConnect: ${connectUrlFor(slug)}\n`);
      return 0;
    } catch (e) {
      stderr.write(`Error: ${e.message}\n`);
      return 1;
    }
  }

  // `connect [slug]` OR shorthand `npx universalmcp <software>`
  if (lower === "connect" || !RESERVED_COMMANDS.has(lower)) {
    const query = lower === "connect" ? positional.slice(1).join(" ").trim() : positional.join(" ").trim();
    const info = await resolveConnectInfo(query, { ...opts, offline: Boolean(flags.offline) });
    const claudeCmd = generateClientConfig("claude-code", info.slug || "", opts).command;
    const cursorCfg = generateClientConfig("cursor", info.slug || "", opts).config;

    if (flags.open) {
      const opened = (opts.openInBrowser || openInBrowser)(info.connectUrl);
      info.browserOpened = opened;
    }

    if (flags.json) {
      stdout.write(
        JSON.stringify({ ...info, claudeCodeCommand: claudeCmd, mcpJson: cursorCfg }, null, 2) + "\n",
      );
      return 0;
    }

    const metaBits = [info.category, info.authType ? `auth: ${info.authType}` : null].filter(Boolean).join(" | ");
    stdout.write(`${info.name}${info.slug ? ` (${info.slug})` : ""}${metaBits ? ` — ${metaBits}` : ""}\n`);
    stdout.write(`  Connect in Browser: ${info.connectUrl}\n`);
    stdout.write(`  Setup Guide:        ${info.guideUrl}\n`);
    stdout.write(`  Remote MCP URL:     ${info.endpoint}\n`);
    if (info.slug) {
      stdout.write(`  Flagship Hub URL:   ${info.hubEndpoint}\n`);
    }
    stdout.write(`\nClaude Code:\n  ${claudeCmd}\n`);
    stdout.write(`\nCursor / Windsurf / Cline (mcp.json):\n${JSON.stringify(cursorCfg, null, 2)}\n`);
    if (flags.open) {
      stdout.write(info.browserOpened ? `\nOpened ${info.connectUrl} in your browser.\n` : `\nOpen ${info.connectUrl} in your browser to connect.\n`);
    }
    return 0;
  }

  printHelp(stdout);
  return 0;
}

function isDirectRun() {
  if (!process.argv[1]) return false;
  try {
    return fs.realpathSync(process.argv[1]) === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return path.resolve(process.argv[1]) === path.resolve(fileURLToPath(import.meta.url));
  }
}

if (isDirectRun()) {
  const code = await runCli(process.argv.slice(2));
  if (code !== 0) process.exit(code);
}
