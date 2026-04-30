import { API_BASE_URL } from "./APIConfig";

/**
 * @fileoverview Konfigurasi string API untuk aplikasi HJSport
 * 
 * @description
 * File ini berisi konstanta yang mendefinisikan semua endpoint URL API
 * yang digunakan dalam aplikasi. Dengan memusatkan semua string API
 * di satu tempat, memudahkan pengelolaan dan pemeliharaan endpoint
 * ketika ada perubahan pada backend.
 * 
 * @remarks
 * - `baseUrl` - URL dasar untuk semua request API, diambil dari environment variable
 * - `contact` - Endpoint untuk mengirim pesan kontak dari pengguna
 * 
 * @example
 * ```typescript
 * import { ApiStrings } from './APIStrings';
 * 
 * // Menggunakan base URL
 * const fullUrl = ApiStrings.baseUrl + ApiStrings.contact;
 * 
 * // Atau digunakan bersama dengan APIHelper
 * await APIHelper.post(ApiStrings.contact, formData);
 * ```
 * 
 * @see {@link APIHelper} untuk penggunaan helper dalam melakukan request API
 * @see {@link AxiosAPIHelper} untuk implementasi request menggunakan Axios
 * 
 * @since 1.0.0
 * @author HJSport Development Team
 */
export const ApiStrings = {
  baseUrl: API_BASE_URL,
  chatQwen: "/api/qwen/ask",
  chatGemini: "/api/gemini/ask",
  // login: "/api/login",
  // register: "/api/register",
};
