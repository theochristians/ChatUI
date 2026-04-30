import type { AxiosRequestConfig } from "axios";
import { HTTPClient } from "./HTTPClient";
import type { APIHelper, JsonObject } from "./APIHelper";

/**
 * Implementasi konkret dari APIHelper menggunakan Axios.
 *
 * @description
 * Mendelegasikan operasi HTTP ke HTTPClient berbasis Axios.
 * Setiap metode mengembalikan payload respons (res.data) dengan tipe generik T.
 *
 * @remarks
 * - Metode dengan body request menyediakan parameter generik B untuk tipe body
 * - Error dari HTTP client diteruskan ke pemanggil (Promise reject)
 *
 * @example
 * ```typescript
 * const api = new AxiosAPIHelper();
 * const result = await api.get<UserResponse>('/users/1');
 * ```
 */
export class AxiosAPIHelper implements APIHelper {
  /**
   * Melakukan HTTP GET request.
   * @param url - URL atau path request
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan body respons bertipe T
   */
  async get<T = JsonObject>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const res = await HTTPClient.get<T>(url, config);
    return res.data as T;
  }

  /**
   * Melakukan HTTP POST request.
   * @param url - URL atau path request
   * @param body - Body request bertipe B
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan body respons bertipe T
   */
  async post<T = JsonObject, B = JsonObject>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const res = await HTTPClient.post<T>(url, body, config);
    return res.data as T;
  }

  /**
   * Melakukan HTTP PUT request.
   * @param url - URL atau path request
   * @param body - Body request bertipe B
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan body respons bertipe T
   */
  async put<T = JsonObject, B = JsonObject>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const res = await HTTPClient.put<T>(url, body, config);
    return res.data as T;
  }

  /**
   * Melakukan HTTP PATCH request.
   * @param url - URL atau path request
   * @param body - Body request bertipe B
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan body respons bertipe T
   */
  async patch<T = JsonObject, B = JsonObject>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const res = await HTTPClient.patch<T>(url, body, config);
    return res.data as T;
  }

  /**
   * Melakukan HTTP DELETE request.
   * @param url - URL atau path request
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan body respons bertipe T
   */
  async delete<T = JsonObject>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const res = await HTTPClient.delete<T>(url, config);
    return res.data as T;
  }

  /**
   * Upload file menggunakan multipart/form-data.
   * @param url - URL atau path request
   * @param formData - FormData berisi file dan field
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan body respons bertipe T
   */
  async upload<T = JsonObject>(
    url: string,
    formData: FormData,
    config?: AxiosRequestConfig
  ): Promise<T> {
    const finalConfig: AxiosRequestConfig = {
      ...(config ?? {}),
      headers: {
        ...(config?.headers ?? {}),
        "Content-Type": "multipart/form-data",
      },
    };

    const res = await HTTPClient.post<T>(url, formData, finalConfig);
    return res.data as T;
  }

  /**
   * Download resource sebagai Blob.
   * @param url - URL resource yang akan diunduh
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan Blob data
   */
  async downloadUri(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<Blob> {
    const res = await HTTPClient.get<Blob>(url, {
      ...(config ?? {}),
      responseType: "blob",
    });
    return res.data;
  }

  /**
   * Download gambar sebagai Blob.
   * @param url - URL gambar
   * @param config - Konfigurasi Axios opsional
   * @returns Promise dengan Blob gambar
   */
  async getImage(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<Blob> {
    const res = await HTTPClient.get<Blob>(url, {
      ...(config ?? {}),
      responseType: "blob",
    });
    return res.data;
  }
}

/** Instance singleton dari AxiosAPIHelper untuk digunakan di seluruh aplikasi */
export const apiHelper = new AxiosAPIHelper();
