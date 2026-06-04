/**
 * QoderCnExecutor — sends chat requests to Qoder CN's domestic inference
 * endpoint at api3.qoder.com.cn with COSY signing and WAF-bypass encoding.
 *
 * Extends QoderExecutor with CN-specific:
 *   - chat URL (api3.qoder.com.cn instead of api3.qoder.sh)
 *   - model catalog (from CN model list endpoint)
 *   - RSA public key (for COSY signing, may differ from international)
 *   - SSL handling (rejectUnauthorized: false for api3.qoder.com.cn)
 */

import { QoderExecutor } from "./qoder.js";
import { PROVIDERS } from "../config/providers.js";
import { proxyAwareFetch } from "../utils/proxyFetch.js";
import {
  QODER_CN_CHAT_URL_ENCODED,
  QODER_CN_MODEL_MAP,
  QODER_CN_RSA_PUBLIC_KEY,
} from "@/lib/qoder-cn/constants.js";
import {
  getQoderCnModelConfig,
  resolveQoderCnModels,
} from "../services/qoderCnModels.js";

export class QoderCnExecutor extends QoderExecutor {
  constructor() {
    super("qoder-cn", PROVIDERS["qoder-cn"], {
      chatUrlEncoded: QODER_CN_CHAT_URL_ENCODED,
      modelMap: QODER_CN_MODEL_MAP,
      rsaPublicKey: QODER_CN_RSA_PUBLIC_KEY,
      modelResolver: {
        getModelConfig: getQoderCnModelConfig,
        resolveModels: resolveQoderCnModels,
      },
    });
  }

  async execute(params) {
    // Wrap proxyAwareFetch to inject rejectUnauthorized: false for
    // api3.qoder.com.cn SSL certificate issues. We intercept the
    // proxyOptions to add the SSL override flag.
    const originalProxyOptions = params.proxyOptions || null;
    const cnProxyOptions = {
      ...originalProxyOptions,
      _cnInsecure: true,
    };
    return super.execute({ ...params, proxyOptions: cnProxyOptions });
  }
}

export default QoderCnExecutor;
