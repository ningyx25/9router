#!/usr/bin/env node
/**
 * Fetch the live Qoder CN model catalog (gateway.qoder.com.cn) using a
 * qoder-cn connection stored in the local 9router database.
 *
 * Usage:  node scripts/fetch-qoder-cn-models.mjs
 */
import { DatabaseSync } from "node:sqlite";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const { buildCosyHeaders } = await import(path.join(root, "open-sse/shared/qoder/cosy.js"));
const { proxyAwareFetch } = await import(path.join(root, "open-sse/utils/proxyFetch.js"));
const { QODER_CN_MODEL_LIST_URL, QODER_CN_RSA_PUBLIC_KEY } = await import(
  path.join(root, "src/lib/qoder-cn/constants.js")
);

const dbPath = path.join(homedir(), ".9router/db/data.sqlite");
let db;
try {
  db = new DatabaseSync(dbPath, { readOnly: true });
} catch (e) {
  console.error(`无法打开数据库 ${dbPath}: ${e.message}`);
  process.exit(1);
}

const rows = db
  .prepare("SELECT id, name, email, data FROM providerConnections WHERE provider = ?")
  .all("qoder-cn");
db.close();

if (!rows.length) {
  console.error(`数据库中没有 qoder-cn 连接 (${dbPath})`);
  process.exit(1);
}

let printed = false;
for (const row of rows) {
  const extra = JSON.parse(row.data || "{}");
  const psd = extra.providerSpecificData || {};
  if (!psd.userId || !extra.accessToken) {
    console.log(`跳过连接 "${row.name || row.id}"：缺少 userId/accessToken`);
    continue;
  }

  const creds = {
    userId: psd.userId,
    authToken: extra.accessToken,
    name: extra.displayName || "",
    email: row.email || "",
    machineId: psd.machineId || "",
  };

  const headers = {
    Accept: "application/json",
    "Accept-Encoding": "identity",
    ...buildCosyHeaders(Buffer.alloc(0), QODER_CN_MODEL_LIST_URL, creds, QODER_CN_RSA_PUBLIC_KEY),
  };

  console.error(`正在通过连接 "${row.name || row.id}" 查询 ${QODER_CN_MODEL_LIST_URL} ...`);
  const resp = await proxyAwareFetch(
    QODER_CN_MODEL_LIST_URL,
    { method: "GET", headers },
    { _cnInsecure: true },
  );

  if (!resp.ok) {
    console.log(`连接 "${row.name || row.id}" 返回 HTTP ${resp.status}${resp.status === 401 ? "（token 可能已过期，请先在面板重新登录）" : ""}`);
    continue;
  }

  const body = await resp.json().catch(() => null);
  if (!body || !Array.isArray(body.chat)) {
    console.log(`连接 "${row.name || row.id}"：响应格式异常`);
    continue;
  }

  console.log(`\n=== qoder-cn 实际可用模型（连接: ${row.name || row.id}${row.email ? " <" + row.email + ">" : ""}）===\n`);
  for (const m of body.chat) {
    if (!m || !m.key) continue;
    const flags = [
      m.is_reasoning ? "reasoning" : "",
      m.is_vl ? "vision" : "",
    ].filter(Boolean).join(",");
    console.log(
      `${m.enable === false ? "[已禁用] " : ""}${m.key}`.padEnd(28) +
      `${m.display_name || m.key}`.padEnd(34) +
      `ctx=${m.max_input_tokens || "?"} out=${m.max_output_tokens || "?"}${flags ? " " + flags : ""}`,
    );
  }
  printed = true;
  break;
}

if (!printed) console.error("\n所有连接均查询失败");
