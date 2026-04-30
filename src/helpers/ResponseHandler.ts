/**
 * Kelas untuk menangani pesan error umum.
 * Digunakan ketika terjadi kesalahan yang tidak terdefinisi.
 */
class Generic {
  unknownError = "Terjadi kesalahan. Silakan coba lagi.";
}

/**
 * Kelas untuk menangani pesan sukses.
 * Berisi pesan-pesan untuk response dengan status code 2xx.
 */
class Success {
  success_200 = "Berhasil.";
  success_201 = "Data berhasil dibuat.";
}

/**
 * Kelas untuk menangani pesan error dari sisi client.
 * Berisi pesan-pesan untuk response dengan status code 4xx.
 */
class ClientError {
  clientError_400 = "Permintaan tidak valid (400).";
  clientError_401 = "Tidak terotorisasi (401).";
  clientError_403 = "Akses ditolak (403).";
  clientError_404 = "Data tidak ditemukan (404).";
}

/**
 * Kelas untuk menangani pesan error dari sisi server.
 * Berisi pesan-pesan untuk response dengan status code 5xx.
 */
class ServerError {
  serverError_500 = "Kesalahan server (500).";
}

/**
 * ResponseHandler adalah kelas utility untuk mengelola dan mengambil pesan response
 * berdasarkan status code HTTP yang diterima dari API.
 *
 * Kelas ini menyediakan:
 * - Pesan error umum untuk kesalahan yang tidak terdefinisi
 * - Pesan sukses untuk response 2xx
 * - Pesan error client untuk response 4xx (400, 401, 403, 404)
 * - Pesan error server untuk response 5xx
 *
 * Semua pesan disediakan dalam Bahasa Indonesia untuk kebutuhan localization.
 *
 * @example
 * ```typescript
 * // Mendapatkan pesan berdasarkan status code
 * const message = ResponseHandler.getMessageFromStatus(404);
 * console.log(message); // Output: "Data tidak ditemukan (404)."
 *
 * // Mendapatkan pesan ketika status tidak diketahui
 * const unknownMessage = ResponseHandler.getMessageFromStatus();
 * console.log(unknownMessage); // Output: "Terjadi kesalahan. Silakan coba lagi."
 * ```
 *
 * @see Generic - Kelas untuk pesan error umum
 * @see Success - Kelas untuk pesan sukses
 * @see ClientError - Kelas untuk pesan error client
 * @see ServerError - Kelas untuk pesan error server
 */
export class ResponseHandler {
  static generic = new Generic();
  static success = new Success();
  static clientError = new ClientError();
  static serverError = new ServerError();

  /**
   * Mengambil pesan yang sesuai berdasarkan status code HTTP.
   *
   * Fungsi ini akan mengembalikan pesan yang sesuai berdasarkan rentang status code:
   * - 200-299: Pesan sukses
   * - 400-499: Pesan error client
   * - 500+: Pesan error server
   * - Undefined/lainnya: Pesan error umum
   *
   * @param status - Status code HTTP yang diterima dari response API (opsional)
   * @returns Pesan string yang sesuai dengan status code dalam Bahasa Indonesia
   *
   * @example
   * ```typescript
   * ResponseHandler.getMessageFromStatus(200); // "Berhasil."
   * ResponseHandler.getMessageFromStatus(201); // "Data berhasil dibuat."
   * ResponseHandler.getMessageFromStatus(401); // "Tidak terotorisasi (401)."
   * ResponseHandler.getMessageFromStatus(500); // "Kesalahan server (500)."
   * ResponseHandler.getMessageFromStatus();    // "Terjadi kesalahan. Silakan coba lagi."
   * ```
   */
  static getMessageFromStatus(status?: number): string {
    if (!status) return this.generic.unknownError;

    if (status >= 200 && status < 300) {
      if (status === 201) return this.success.success_201;
      return this.success.success_200;
    }

    if (status >= 400 && status < 500) {
      if (status === 400) return this.clientError.clientError_400;
      if (status === 401) return this.clientError.clientError_401;
      if (status === 403) return this.clientError.clientError_403;
      if (status === 404) return this.clientError.clientError_404;
      return this.generic.unknownError;
    }

    if (status >= 500) {
      if (status === 500) return this.serverError.serverError_500;
      return this.serverError.serverError_500;
    }

    return this.generic.unknownError;
  }
}