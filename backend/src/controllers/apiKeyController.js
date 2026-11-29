import crypto from "crypto";
import { prisma } from "../config/db.js";

export const listKeys = async (req, res) => {
  try {
    const { projectId } = req.query;

    const whereClause = { userId: req.user.id };
    if (projectId) {
      whereClause.projectId = String(projectId);
    }

    const apiKeys = await prisma.apiKey.findMany({
      where: whereClause,
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json({ apiKeys });
  } catch (err) {
    return res.status(500).json({ error: "Failed to list API keys: " + err.message });
  }
};

export const createKey = async (req, res) => {
  try {
    const { name, projectId } = req.body;

    if (!projectId) {
      return res.status(400).json({ error: "projectId is required to generate an API key." });
    }

    const project = await prisma.project.findFirst({
      where: { id: projectId, userId: req.user.id },
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found or not owned by you." });
    }

    const generatedKey = `pk_live_${crypto.randomBytes(18).toString("hex")}`;

    const apiKey = await prisma.apiKey.create({
      data: {
        name: name?.trim() || "Default Key",
        key: generatedKey,
        userId: req.user.id,
        projectId,
      },
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
    });

    return res.status(201).json({
      message: "API Key generated successfully!",
      apiKey,
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to create API key: " + err.message });
  }
};

export const deleteKey = async (req, res) => {
  try {
    const { id } = req.params;

    const apiKey = await prisma.apiKey.findFirst({
      where: { id, userId: req.user.id },
    });

    if (!apiKey) {
      return res.status(404).json({ error: "API Key not found." });
    }

    await prisma.apiKey.delete({ where: { id } });

    return res.json({ message: "API Key revoked successfully." });
  } catch (err) {
    return res.status(500).json({ error: "Failed to revoke API key: " + err.message });
  }
};
