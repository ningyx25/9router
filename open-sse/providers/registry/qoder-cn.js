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
  // Same model keys as international Qoder; the live catalog is fetched from
  // gateway.qoder.com.cn /algo/api/v2/model/list (services/qoderCnModels.js).
  models: [
    { id: "auto", name: "Qoder Auto (CN)" },
    { id: "ultimate", name: "Qoder Ultimate (CN)" },
    { id: "performance", name: "Qoder Performance (CN)" },
    { id: "efficient", name: "Qoder Efficient (CN)" },
    { id: "lite", name: "Qoder Lite (CN)" },
    { id: "qmodel", name: "Qwen 3.6 Plus (Qoder CN)" },
    { id: "qmodel_latest", name: "Qwen Latest (Qoder CN)" },
    { id: "dmodel", name: "DeepSeek V4 Pro (Qoder CN)" },
    { id: "dfmodel", name: "DeepSeek V4 Flash (Qoder CN)" },
    { id: "gm51model", name: "GLM 5.1 (Qoder CN)" },
    { id: "kmodel", name: "Kimi K2.6 (Qoder CN)" },
    { id: "mmodel", name: "MiniMax M2.7 (Qoder CN)" },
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
