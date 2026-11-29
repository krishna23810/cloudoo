import fs from "fs/promises";
import path from "path";

export class LocalStorageProvider {
  constructor() {
    this.name = "Local Storage Fallback";
    this.baseDir = path.resolve(process.cwd(), "uploads");
    this.port = Number(process.env.PORT) || 5000;
  }

  async ensureDir(dirPath) {
    try {
      await fs.mkdir(dirPath, { recursive: true });
    } catch {
      // directory already exists
    }
  }

  async upload({ fileName, mimeType, buffer, userId, projectId }) {
    const safeName = `${Date.now()}-${fileName.replace(/\s+/g, "_")}`;

    let key;
    if (userId && projectId) {
      key = `${userId}/${projectId}/${safeName}`;
    } else if (userId) {
      key = `${userId}/${safeName}`;
    } else if (projectId) {
      key = `${projectId}/${safeName}`;
    } else {
      key = safeName;
    }

    const filePath = path.join(this.baseDir, key);
    await this.ensureDir(path.dirname(filePath));

    await fs.writeFile(filePath, buffer);

    const url = `http://localhost:${this.port}/uploads/${key}`;

    return {
      key,
      url,
      size: buffer.length,
    };
  }

  async delete(key) {
    const filePath = path.join(this.baseDir, key);
    try {
      await fs.unlink(filePath);
    } catch {
      // file might not exist
    }
  }
}
