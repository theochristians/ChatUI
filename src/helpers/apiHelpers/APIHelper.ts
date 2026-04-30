import type { AxiosRequestConfig } from "axios";

/**
 * Tipe objek JSON generik dengan nilai unknown.
 * Digunakan sebagai default type untuk response dan request body.
 */
export type JsonObject = Record<string, unknown>;

/**
 * Abstraksi helper untuk melakukan panggilan HTTP.
 *
 * @description
 * Menyediakan metode umum untuk request RESTful: GET, POST, PUT, PATCH, DELETE,
 * serta fungsi upload/download khusus untuk menangani file/Blob.
 *
 * @remarks
 * - Semua metode mengembalikan Promise dengan tipe generik T (default: JsonObject)
 * - Untuk metode dengan body (POST/PUT/PATCH), tersedia generik B untuk request body
 * - Parameter config bersifat opsional (AxiosRequestConfig)
 * - Upload menggunakan FormData, download mengembalikan Blob
 *
 * @example
 * ```typescript
 * const result = await apiHelper.get<UserResponse>('/users/1');
 * await apiHelper.post<CreateResponse, UserInput>('/users', { name: 'John' });
 * ```
 */
export interface APIHelper {
  /**
   * Melakukan HTTP GET request.
   * @param url - Endpoint URL
   * @param config - Konfigurasi axios opsional
   * @returns Response body sebagai tipe T
   */
  get<T = JsonObject>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T>;

  /**
   * Melakukan HTTP POST request.
   * @param url - Endpoint URL
   * @param body - Request body
   * @param config - Konfigurasi axios opsional
   * @returns Response body sebagai tipe T
   */
  post<T = JsonObject, B = JsonObject>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T>;

  /**
   * Melakukan HTTP PUT request untuk penggantian resource.
   * @param url - Endpoint URL
   * @param body - Request body
   * @param config - Konfigurasi axios opsional
   * @returns Response body sebagai tipe T
   */
  put<T = JsonObject, B = JsonObject>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T>;

  /**
   * Melakukan HTTP PATCH request untuk perubahan parsial.
   * @param url - Endpoint URL
   * @param body - Request body
   * @param config - Konfigurasi axios opsional
   * @returns Response body sebagai tipe T
   */
  patch<T = JsonObject, B = JsonObject>(
    url: string,
    body?: B,
    config?: AxiosRequestConfig
  ): Promise<T>;

  /**
   * Melakukan HTTP DELETE request.
   * @param url - Endpoint URL
   * @param config - Konfigurasi axios opsional
   * @returns Response body sebagai tipe T
   */
  delete<T = JsonObject>(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<T>;

  /**
   * Upload file menggunakan multipart/form-data.
   * @param url - Endpoint URL
   * @param formData - FormData yang berisi file
   * @param config - Konfigurasi axios opsional
   * @returns Response body sebagai tipe T
   */
  upload<T = JsonObject>(
    url: string,
    formData: FormData,
    config?: AxiosRequestConfig
  ): Promise<T>;

  /**
   * Download resource sebagai Blob.
   * @param url - URL resource yang akan diunduh
   * @param config - Konfigurasi axios opsional
   * @returns Blob data dari response
   */
  downloadUri(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<Blob>;

  /**
   * Download gambar sebagai Blob.
   * @param url - URL gambar
   * @param config - Konfigurasi axios opsional
   * @returns Blob data gambar
   */
  getImage(
    url: string,
    config?: AxiosRequestConfig
  ): Promise<Blob>;
}
