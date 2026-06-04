/**
 * Qoder CN (China) API constants.
 *
 * Mirrors src/lib/qoder/constants.js but with Chinese domestic endpoints:
 *   openapi.qoder.com.cn  - device flow + userinfo + quota usage
 *   center.qoder.com.cn   - token refresh (not resolving yet, best-effort)
 *   gateway.qoder.com.cn    - inference (chat) + model list, requires COSY signing
 *   qoder.com.cn/device     - browser landing page for device authorization
 */

export {
  QODER_IDE_VERSION,
  QODER_CLIENT_TYPE,
  QODER_DATA_POLICY,
  QODER_LOGIN_VERSION,
  QODER_MACHINE_OS,
  QODER_MACHINE_TYPE,
} from "../qoder/constants.js";

export const QODER_CN_OPENAPI_BASE = "https://openapi.qoder.com.cn";
export const QODER_CN_CENTER_BASE = "https://center.qoder.com.cn";
export const QODER_CN_CHAT_BASE = "https://gateway.qoder.com.cn";

export const QODER_CN_LOGIN_URL = "https://qoder.com.cn/device/selectAccounts";

// Device flow endpoints
export const QODER_CN_DEVICE_TOKEN_URL = `${QODER_CN_OPENAPI_BASE}/api/v1/deviceToken/poll`;
export const QODER_CN_USERINFO_URL = `${QODER_CN_OPENAPI_BASE}/api/v1/userinfo`;
export const QODER_CN_QUOTA_USAGE_URL = `${QODER_CN_OPENAPI_BASE}/api/v2/quota/usage`;
export const QODER_CN_REFRESH_TOKEN_URL = `${QODER_CN_CENTER_BASE}/algo/api/v3/user/refresh_token`;

// Inference endpoints (under /algo on gateway.qoder.com.cn, all COSY-signed)
export const QODER_CN_CHAT_SIG_PATH = "/api/v2/service/pro/sse/agent_chat_generation";
export const QODER_CN_CHAT_URL = `${QODER_CN_CHAT_BASE}/algo${QODER_CN_CHAT_SIG_PATH}?FetchKeys=llm_model_result&AgentId=agent_common`;
export const QODER_CN_CHAT_URL_ENCODED = `${QODER_CN_CHAT_URL}&Encode=1`;
export const QODER_CN_MODEL_LIST_URL = `${QODER_CN_CHAT_BASE}/algo/api/v2/model/list`;

// Canonical model identifiers — same as international; the live catalog
// fetch determines which are actually available on the CN deployment.
export const QODER_CN_MODEL_MAP = {
  auto: "auto",
  ultimate: "ultimate",
  performance: "performance",
  efficient: "efficient",
  lite: "lite",
  qmodel: "qmodel",
  qmodel_latest: "qmodel_latest",
  dmodel: "dmodel",
  dfmodel: "dfmodel",
  gm51model: "gm51model",
  kmodel: "kmodel",
  mmodel: "mmodel",
};

// RSA public key for COSY encryption.
// TODO: verify against the CN IDE binary — the CN deployment may ship a
// different key. If signing fails with 401/403, extract the key from the
// CN IDE and replace this value.
export const QODER_CN_RSA_PUBLIC_KEY = `-----BEGIN PUBLIC KEY-----
MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQDA8iMH5c02LilrsERw9t6Pv5Nc
4k6Pz1EaDicBMpdpxKduSZu5OANqUq8er4GM95omAGIOPOh+Nx0spthYA2BqGz+l
6HRkPJ7S236FZz73In/KVuLnwI8JJ2CbuJap8kvheCCZpmAWpb/cPx/3Vr/J6I17
XcW+ML9FoCI6AOvOzwIDAQAB
-----END PUBLIC KEY-----`;
