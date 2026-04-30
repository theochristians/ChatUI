import { Environment } from "../enviroment";
import type { EnvironmentName } from "../enviroment";

export interface ApiConfig {
  baseUrl: string;
  apiToken: string;
  cdnBaseUrl: string;
  projectImageBaseUrl: string;
}

/**
 * Konfigurasi API untuk berbagai environment aplikasi.
 *
 * @description
 * Menyimpan pengaturan konfigurasi API berdasarkan environment
 * yang sedang digunakan (development atau production).
 *
 * @remarks
 * - `dev`: Konfigurasi untuk environment pengembangan
 * - `prod`: Konfigurasi untuk environment produksi
 *
 * @see {@link EnvironmentName}
 * @see {@link ApiConfig}
 */

const CONFIGS: Record<EnvironmentName, ApiConfig> = {
  dev: {
    baseUrl: "",
    apiToken: "",
    cdnBaseUrl: "",
    projectImageBaseUrl: "",
  },
  prod: {
    baseUrl: "",
    apiToken: "",
    cdnBaseUrl: "",
    projectImageBaseUrl: "",
  },
};

/**
 * Helper untuk mengambil environment variable secara type-safe.
 * @param key - Nama environment variable
 * @returns Nilai environment variable atau undefined
 */

const getEnv = (key: string): string | undefined => {
  const env = import.meta.env as Record<string, string | undefined>;
  return env[key];
};

const envFromVar = (getEnv("VITE_ENV") ??
    getEnv("REACT_APP_ENV")) as EnvironmentName | undefined;

const resolvedEnv: EnvironmentName =
    envFromVar && (envFromVar === "dev" || envFromVar === "prod")
        ? envFromVar
        : Environment.env;

const fallback = CONFIGS[resolvedEnv];

/**
 * Konfigurasi API final yang sudah di-resolve dari environment variables.
 */

export const apiConfig: ApiConfig = {
  baseUrl:getEnv("VITE_API_BASE_URL") ??
      getEnv("REACT_APP_API_BASE_URL") ??
      fallback.baseUrl,
  apiToken:
      getEnv("VITE_API_TOKEN") ??
      getEnv("REACT_APP_API_TOKEN") ??
      fallback.apiToken,
  cdnBaseUrl:
      getEnv("VITE_CDN_BASE_URL") ??
      getEnv("REACT_APP_CDN_BASE_URL") ??
      fallback.cdnBaseUrl,
  projectImageBaseUrl:
      getEnv("VITE_PROJECT_IMAGE_BASE_URL") ??
      getEnv("REACT_APP_PROJECT_IMAGE_BASE_URL") ??
      fallback.projectImageBaseUrl,
};

export const API_BASE_URL = apiConfig.baseUrl;
export const API_TOKEN = apiConfig.apiToken;
export const PROJECT_IMAGE_BASE_URL = apiConfig.projectImageBaseUrl;
