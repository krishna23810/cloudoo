import jwt from "jsonwebtoken";
import { prisma } from "../config/db.js";

export const requireAuth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Unauthorized: Missing Bearer token." });
    }

    const token = authHeader.split(" ")[1];
    const secret = process.env.JWT_SECRET || "fallback-secret";
    const decoded = jwt.verify(token, secret);

    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Unauthorized: Invalid or expired token." });
  }
};

export const requireAuthOrApiKey = async (req, res, next) => {
  if (req.headers["x-api-key"] || req.query.apiKey) {
    return requireApiKey(req, res, next);
  }
  return requireAuth(req, res, next);
};

export const requireApiKey = async (req, res, next) => {
  try {
    const apiKeyHeader = req.headers["x-api-key"] || req.query.apiKey;

    if (!apiKeyHeader) {
      return res.status(401).json({
        error: "Unauthorized: Missing API Key. Provide 'x-api-key' in request headers.",
      });
    }

    const apiKeyRecord = await prisma.apiKey.findUnique({
      where: { key: String(apiKeyHeader) },
      include: {
        project: true,
        user: true,
      },
    });

    if (!apiKeyRecord) {
      return res.status(401).json({ error: "Unauthorized: Invalid API Key." });
    }

    req.user = {
      id: apiKeyRecord.user.id,
      email: apiKeyRecord.user.email,
    };
    req.project = {
      id: apiKeyRecord.project.id,
      name: apiKeyRecord.project.name,
      userId: apiKeyRecord.project.userId,
    };
    req.apiKey = {
      id: apiKeyRecord.id,
      key: apiKeyRecord.key,
    };

    // Update lastUsedAt asynchronously in background
    prisma.apiKey
      .update({
        where: { id: apiKeyRecord.id },
        data: { lastUsedAt: new Date() },
      })
      .catch(() => {});

    next();
  } catch (err) {
    return res.status(500).json({ error: "Failed to validate API Key: " + err.message });
  }
};
