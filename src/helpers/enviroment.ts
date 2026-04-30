export type EnvironmentName = "dev" | "prod";

/**
 * Kelas Environment
 * 
 * Kelas ini digunakan untuk mengelola konfigurasi lingkungan (environment) aplikasi.
 * Menyediakan akses terpusat untuk menentukan lingkungan mana yang sedang aktif,
 * seperti 'dev' (development), atau 'production'.
 * @example
 * ```typescript
 * // Mendapatkan lingkungan saat ini
 * const currentEnvironment = Environment.env;
 * console.log(currentEnvironment); // Output: "dev"
 * 
 * // Menggunakan dalam kondisi
 * if (Environment.env === "dev") {
 *   console.log("Aplikasi berjalan dalam mode pengembangan");
 * }
 * ```
 * 
 * @remarks
 * - Properti `currentEnv` bersifat readonly dan private, sehingga tidak dapat diubah dari luar kelas
 * - Untuk mengubah lingkungan, perlu mengubah nilai langsung pada properti `currentEnv`
 * - Pastikan tipe `EnvironmentName` sudah didefinisikan sebelum menggunakan ini
 * 
 * @see EnvironmentName - Tipe yang mendefinisikan nilai lingkungan yang valid
 */
export class Environment {
  private static readonly currentEnv: EnvironmentName = "dev";

  static get env(): EnvironmentName {
    return this.currentEnv;
  }
}
