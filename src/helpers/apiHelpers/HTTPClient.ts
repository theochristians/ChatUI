import axios, { AxiosError } from "axios";
import type {
  AxiosInstance,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from "axios";
import { API_BASE_URL, API_TOKEN } from "../apiSettings/APIConfig";


/**
 * =============================================================================
 * HTTP CLIENT - KONFIGURASI AXIOS INSTANCE
 * =============================================================================
 * 
 * File ini berisi konfigurasi utama untuk HTTP Client menggunakan Axios.
 * HTTPClient ini digunakan sebagai instance utama untuk melakukan semua
 * request HTTP ke API backend.
 * 
 * FITUR UTAMA:
 * - Base URL yang sudah dikonfigurasi dari API_BASE_URL
 * - Timeout default 15 detik untuk mencegah request menggantung
 * - Interceptor untuk request (menambahkan headers otomatis)
 * - Interceptor untuk response (handling error global)
 * - Otomatis menambahkan Content-Type: application/json
 * - Otomatis menambahkan X-Api-Token dari konfigurasi
 * - Otomatis menambahkan Authorization Bearer token dari localStorage
 * 
 * CARA PENGGUNAAN:
 * ```typescript
 * import HTTPClient from "./HTTPClient";
 * 
 * // GET request
 * const response = await HTTPClient.get("/endpoint");
 * 
 * // POST request dengan body
 * const response = await HTTPClient.post("/endpoint", { data: "value" });
 * 
 * // PUT request
 * const response = await HTTPClient.put("/endpoint/1", { data: "updated" });
 * 
 * // DELETE request
 * const response = await HTTPClient.delete("/endpoint/1");
 * ```
 * 
 * CATATAN PENTING:
 * - Pastikan API_BASE_URL dan API_TOKEN sudah dikonfigurasi di APIConfig.ts
 * - Access token akan diambil dari localStorage dengan key "accessToken"
 * - Jika terjadi error 401/403, bisa ditambahkan logic redirect ke login
 * 
 * =============================================================================
 */

/**
 * Membuat instance Axios dengan konfigurasi dasar
 * 
 * @constant HTTPClient
 * @type {AxiosInstance}
 * 
 * KONFIGURASI:
 * - baseURL: URL dasar API yang akan digunakan untuk semua request
 * - timeout: Waktu maksimal menunggu response (15000ms = 15 detik)
 */
export const HTTPClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000, 
});

/**
 * Key yang digunakan untuk menyimpan access token di localStorage
 * 
 * @constant ACCESS_TOKEN_KEY
 * @type {string}
 */
const ACCESS_TOKEN_KEY = "accessToken";

/**
 * =============================================================================
 * FUNGSI HELPER - GET ACCESS TOKEN
 * =============================================================================
 * 
 * Fungsi untuk mengambil access token dari localStorage.
 * Fungsi ini aman digunakan di server-side rendering (SSR) karena
 * melakukan pengecekan apakah window tersedia atau tidak.
 * 
 * @function getAccessToken
 * @returns {string | null} Access token jika ada, null jika tidak ada atau error
 * 
 * ALUR KERJA:
 * 1. Cek apakah kode berjalan di browser (window !== undefined)
 * 2. Jika di server, return null
 * 3. Jika di browser, ambil token dari localStorage
 * 4. Jika terjadi error (misal: localStorage disabled), return null
 */
function getAccessToken(): string | null {
  if (typeof window === "undefined") return null;

  try {
    return window.localStorage.getItem(ACCESS_TOKEN_KEY);
  } catch {
    return null;
  }
}

/**
 * =============================================================================
 * FUNGSI HELPER - DECRYPT TOKEN
 * =============================================================================
 * 
 * Fungsi untuk mendekripsi token jika token disimpan dalam format terenkripsi.
 * Saat ini fungsi ini hanya mengembalikan token apa adanya (placeholder).
 * 
 * @function decryptToken
 * @param {string} token - Token yang akan didekripsi
 * @returns {string} Token yang sudah didekripsi
 * 
 * CATATAN:
 * - Implementasi dekripsi bisa ditambahkan sesuai kebutuhan
 * - Contoh: menggunakan CryptoJS atau library enkripsi lainnya
 * - Pastikan algoritma dekripsi sesuai dengan enkripsi saat menyimpan
 */
function decryptToken(token: string): string {
  return token;
}

/**
 * =============================================================================
 * REQUEST INTERCEPTOR
 * =============================================================================
 * 
 * Interceptor ini akan dijalankan SEBELUM setiap request dikirim ke server.
 * Digunakan untuk menambahkan headers yang diperlukan secara otomatis.
 * 
 * HEADERS YANG DITAMBAHKAN:
 * 1. Content-Type: application/json (jika belum ada)
 * 2. X-Api-Token: Token API dari konfigurasi
 * 3. Authorization: Bearer token dari localStorage (jika user sudah login)
 * 
 * ALUR KERJA:
 * 1. Pastikan object headers ada
 * 2. Set Content-Type jika belum ada
 * 3. Tambahkan X-Api-Token dari konfigurasi
 * 4. Ambil access token dari localStorage
 * 5. Jika ada token, tambahkan ke header Authorization
 * 6. Return config yang sudah dimodifikasi
 * 
 * PENANGANAN ERROR:
 * - Jika terjadi error saat setup request, error akan di-reject
 */
HTTPClient.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        config.headers.set("Content-Type", config.headers.get("Content-Type") ?? "application/json");

        if (API_TOKEN) {
            config.headers.set("X-Api-Token", API_TOKEN);
        }

        const rawToken = getAccessToken();
        if (rawToken) {
            const token = decryptToken(rawToken);
            config.headers.set("Authorization", `Bearer ${token}`);
        }

        return config;
    },
    (error: AxiosError) => Promise.reject(error)
);

/**
 * =============================================================================
 * RESPONSE INTERCEPTOR
 * =============================================================================
 * 
 * Interceptor ini akan dijalankan SETELAH response diterima dari server.
 * Digunakan untuk handling response dan error secara global.
 * 
 * PENANGANAN RESPONSE:
 * - Response sukses (2xx): Langsung dikembalikan tanpa modifikasi
 * - Response error: Masuk ke error handler
 * 
 * PENANGANAN ERROR:
 * - 401 (Unauthorized): User tidak terautentikasi
 *   - Bisa ditambahkan logic: redirect ke halaman login
 *   - Bisa ditambahkan logic: refresh token
 * 
 * - 403 (Forbidden): User tidak memiliki akses
 *   - Bisa ditambahkan logic: tampilkan pesan error
 *   - Bisa ditambahkan logic: redirect ke halaman error
 * 
 * CATATAN:
 * - Tambahkan logic sesuai kebutuhan di dalam blok if
 * - Contoh: window.location.href = "/login" untuk redirect
 * - Contoh: dispatch action logout ke Redux/Context
 */
HTTPClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const status = error.response?.status;

    // Handle error 401 (Unauthorized) dan 403 (Forbidden)
    if (status === 401 || status === 403) {
      // TODO: Tambahkan logic handling di sini
      // Contoh:
      // - Redirect ke halaman login
      // - Hapus token dari localStorage
      // - Tampilkan notifikasi error
      // - Trigger refresh token mechanism
    }

    return Promise.reject(error);
  }
);

export default HTTPClient;
