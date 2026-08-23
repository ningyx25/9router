export default {
  id: "qoder-cn",
  priority: 30,
  alias: "qdc",
  uiAlias: "qdc",
  display: {
    name: "Qoder (China)",
    icon: "water_drop",
    color: "#DC2626",
    website: "https://qoder.com.cn",
    notice: {
      signupUrl: "https://qoder.com.cn",
    },
    deprecated: true,
    deprecationNotice: "RISK_NOTICE",
  },
  category: "free",
  transport: {
    baseUrl: "https://gateway.qoder.com.cn/algo/api/v2/service/pro/sse/agent_chat_generation",
    headers: {},
    timeoutMs: 120000,
    stallTimeoutMs: 120000,
    usage: {
      url: "https://openapi.qoder.com.cn/api/v2/quota/usage",
    },
  },
  // Snapshot of the live catalog from gateway.qoder.com.cn /algo/api/v2/model/list
  // (fetched 2026-08-23). The live catalog remains authoritative at runtime —
  // services/qoderCnModels.js resolves configs dynamically per request.
  models: [
    { id: "auto", name: "Qoder Auto (CN)" },
    { id: "qmodel_38max", name: "Qwen 3.8 Max (CN)" },
    { id: "qmodel_latest", name: "Qwen 3.7 Max (CN)" },
    { id: "qmodel", name: "Qwen 3.7 Plus (CN)" },
    { id: "q37fmodel", name: "Qwen 3.7 Flash (CN)" },
    { id: "dmodel", name: "DeepSeek V4 Pro (CN)" },
    { id: "dfmodel", name: "DeepSeek V4 Flash (CN)" },
    { id: "gmodel", name: "GLM 5.3 (CN)" },
    { id: "gm51model", name: "GLM 5.2 (CN)" },
    { id: "kmodel", name: "Kimi K2.7 Code (CN)" },
    { id: "mmodel", name: "MiniMax M2.7 (CN)" },
  ],
  oauth: {
    openApiBaseUrl: "https://openapi.qoder.com.cn",
    centerBaseUrl: "https://center.qoder.com.cn",
    chatBaseUrl: "https://gateway.qoder.com.cn",
    deviceTokenUrl: "https://openapi.qoder.com.cn/api/v1/deviceToken/poll",
    refreshUrl: "https://center.qoder.com.cn/algo/api/v3/user/refresh_token",
    userInfoUrl: "https://openapi.qoder.com.cn/api/v1/userinfo",
    quotaUsageUrl: "https://openapi.qoder.com.cn/api/v2/quota/usage",
    loginUrl: "https://qoder.com.cn/device/selectAccounts",
  },
  features: {
    usage: true,
  },
};
