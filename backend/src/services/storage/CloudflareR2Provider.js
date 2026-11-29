import { S3Client, PutObjectCommand, DeleteObjectCommand } from "@aws-sdk/client-s3";

export class CloudflareR2Provider {
  constructor() {
    this.name = "Cloudflare R2";
    const accountId = process.env.R2_ACCOUNT_ID;
    const accessKeyId = process.env.R2_ACCESS_KEY_ID;
    const secretAccessKey = process.env.R2_SECRET_ACCESS_KEY;
    const bucket = process.env.R2_BUCKET_NAME;
    const publicDomain = process.env.R2_PUBLIC_DOMAIN;

    if (!accountId || !accessKeyId || !secretAccessKey || !bucket) {
      throw new Error(
        "Missing Cloudflare R2 credentials (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET_NAME)."
      );
    }

    this.bucket = bucket;
    this.publicDomain = (publicDomain || "").replace(/\/+$/, "");

    this.s3 = new S3Client({
      region: "auto",
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId,
        secretAccessKey,
      },
    });
  }

  async upload({ fileName, mimeType, buffer, userFolder, projectFolder, userId, projectId }) {
    // Store real file name directly
    const safeName = fileName.replace(/\s+/g, "_");
    const userDir = userFolder || userId;
    const projDir = projectFolder || projectId;

    // Root folder per user name, with project/workspace name folders nested inside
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

    await this.s3.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: buffer,
        ContentType: mimeType,
      })
    );

    const url = this.publicDomain
      ? `${this.publicDomain}/${key}`
      : `https://${this.bucket}.${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com/${key}`;

    return {
      key,
      url,
      size: buffer.length,
    };
  }

  async delete(key) {
    await this.s3.send(
      new DeleteObjectCommand({
        Bucket: this.bucket,
        Key: key,
      })
    );
  }
}
