import { CloudflareR2Provider } from "./CloudflareR2Provider.js";
import { LocalStorageProvider } from "./LocalStorageProvider.js";

let storageProviderInstance = null;

export function getStorageProvider() {
  if (storageProviderInstance) {
    return storageProviderInstance;
  }

  const hasR2 =
    process.env.R2_ACCOUNT_ID &&
    process.env.R2_ACCESS_KEY_ID &&
    process.env.R2_SECRET_ACCESS_KEY &&
    process.env.R2_BUCKET_NAME;

  if (hasR2) {
    try {
      storageProviderInstance = new CloudflareR2Provider();
      console.log("🚀 Storage Provider active: Cloudflare R2");
      return storageProviderInstance;
    } catch (err) {
      console.warn("⚠️ Failed to initialize Cloudflare R2 provider:", err.message);
    }
  }

  if (process.env.ENABLE_LOCAL_STORAGE_FALLBACK === "true" || !hasR2) {
    console.log("ℹ️ Storage Provider active: Local Storage Fallback (uploads folder)");
    storageProviderInstance = new LocalStorageProvider();
    return storageProviderInstance;
  }

  throw new Error("No valid storage provider could be initialized. Please check your .env configuration.");
}
