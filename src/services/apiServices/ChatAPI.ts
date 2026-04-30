import axios from "axios";
import { ApiStrings } from "../../helpers/apiSettings/APIStrings";
import { apiHelper } from "../../helpers/apiHelpers/AxiosApiHelper";
import type { ChatResponse } from "../models/ChatResponseAPI";
import type { ChatRequest } from "../models/ChatRequestAPI";
import { ChatApiError } from "../models/ChatApiError";

const CHAT_TIMEOUT_MS = 3 * 60 * 1000;

const getBackendErrorMessage = (responseData: unknown): string | undefined => {
  if (!responseData || typeof responseData !== "object") return undefined;

  const data = responseData as Record<string, unknown>;

  if (typeof data.message === "string" && data.message.trim())
    return data.message;

  if (typeof data.error === "string" && data.error.trim())
    return data.error;

  if (data.data && typeof data.data === "object") {
    const nested = (data.data as Record<string, unknown>).message;
    if (typeof nested === "string" && nested.trim()) return nested;
  }

  return undefined;
};

const parseRetryAfterSeconds = (headers: unknown): number | undefined => {
  if (!headers || typeof headers !== "object") return undefined;

  const headerMap = headers as Record<string, unknown>;
  const raw =
    "get" in headerMap && typeof (headerMap as { get?: unknown }).get === "function"
      ? (headerMap as { get: (k: string) => unknown }).get("retry-after")
      : headerMap["retry-after"] ?? headerMap["Retry-After"];

  const value = Array.isArray(raw) ? raw[0] : raw;
  if (typeof value !== "string" || !value.trim()) return undefined;

  const numeric = Number(value);
  if (Number.isFinite(numeric) && numeric > 0) return Math.ceil(numeric);

  const date = Date.parse(value);
  if (Number.isNaN(date)) return undefined;

  const remaining = Math.ceil((date - Date.now()) / 1000);
  return remaining > 0 ? remaining : undefined;
};

const createChatApiError = (error: unknown): ChatApiError => {
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const backendMessage = getBackendErrorMessage(error.response?.data);
    const retryAfterSeconds = parseRetryAfterSeconds(error.response?.headers);

    if (!error.response) {
      if (error.code === "ECONNABORTED" || error.code === "ERR_CANCELED") {
        return new ChatApiError(
          "Request timeout — model sedang sibuk. Coba lagi atau pilih model lain.",
          undefined,
          undefined,
          true // retryable
        );
      }

      return new ChatApiError(
        `Gagal terhubung ke server: ${error.message}`,
        undefined,
        undefined,
        false
      );
    }

    if (status === 429) {
      return new ChatApiError(
        backendMessage ?? "Model sedang ramai digunakan. Coba lagi sebentar.",
        status,
        retryAfterSeconds,
        true
      );
    }

    if (status != null && status >= 500) {
      return new ChatApiError(
        backendMessage ?? `Server error (${status}). Mencoba ulang...`,
        status,
        undefined,
        true // server error biasanya retryable
      );
    }

    return new ChatApiError(
      backendMessage ?? `Request gagal (${status})`,
      status,
      undefined,
      false
    );
  }

  return new ChatApiError("Terjadi kesalahan yang tidak diketahui.");
};

// Kirim request dengan timeout panjang
// Jika apiHelper.post menerima config (Axios RequestConfig) sebagai argumen ke-3, gunakan ini.
// Kalau tidak, set timeout di instance axios kamu di AxiosApiHelper.ts: `instance.defaults.timeout = 180000`
const postWithTimeout = <TResponse, TRequest>(
  url: string,
  payload: TRequest
): Promise<TResponse> => {
  return apiHelper.post<TResponse, TRequest>(url, payload, {
    timeout: CHAT_TIMEOUT_MS,
  } as Parameters<typeof apiHelper.post>[2]);
};

export async function sendChatMessageQwen(
  message: string,
  model_ai?: string
): Promise<ChatResponse> {
  const payload: ChatRequest = {
    message,
    ...(model_ai?.trim() ? { model_ai } : {}),
  };

  try {
    return await postWithTimeout<ChatResponse, ChatRequest>(
      ApiStrings.chatQwen,
      payload
    );
  } catch (error: unknown) {
    throw createChatApiError(error);
  }
}

export async function sendChatMessageGemini(
  message: string,
  model_ai?: string
): Promise<ChatResponse> {
  const payload: ChatRequest = {
    message,
    ...(model_ai?.trim() ? { model_ai } : {}),
  };

  try {
    return await postWithTimeout<ChatResponse, ChatRequest>(
      ApiStrings.chatGemini,
      payload
    );
  } catch (error: unknown) {
    throw createChatApiError(error);
  }
}