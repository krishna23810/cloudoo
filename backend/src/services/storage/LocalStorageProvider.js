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

  async upload({ fileName, mimeType, buffer, userFolder, projectFolder, userId, projectId }) {
    // Store real file name directly
    const safeName = fileName.replace(/\s+/g, "_");
    const userDir = userFolder || userId;
    const projDir = projectFolder || projectId;

    let key;
    if (userDir && projDir) {
      key = `${userDir}/${projDir}/${safeName}`;
    } else if (userDir) {
      key = `${userDir}/${safeName}`;
    } else if (projDir) {
      key = `${projDir}/${safeName}`;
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
