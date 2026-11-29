import { prisma } from "../config/db.js";
import { getStorageProvider } from "../services/storage/index.js";

export const uploadFile = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        error: "No file uploaded. Please supply a 'file' field in multipart/form-data.",
      });
    }

    let projectId = req.project?.id || req.body.projectId || req.query.projectId;
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized user." });
    }

    // Fetch user and project records to get clean human-readable folder names
    const [userRecord, projectRecord] = await Promise.all([
      prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, name: true, email: true },
      }),
      projectId
        ? prisma.project.findUnique({
            where: { id: projectId },
            select: { id: true, name: true },
          })
        : prisma.project.findFirst({
            where: { userId },
            orderBy: { createdAt: "asc" },
            select: { id: true, name: true },
          }),
    ]);

    if (!projectRecord) {
      return res.status(400).json({ error: "No project found. Please create a project first." });
    }

    projectId = projectRecord.id;

    // Clean folder names for S3/R2 storage (e.g. "krishna" and "Default-Project")
    const sanitizeFolder = (str) => {
      if (!str) return "default";
      return str
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-zA-Z0-9_.-]/g, "");
    };

    const userFolder = sanitizeFolder(userRecord?.name || userRecord?.email?.split("@")[0] || userId);
    const projectFolder = sanitizeFolder(projectRecord?.name || projectId);

    // Use real filename (converting whitespace to safe underscores)
    const rawCleanName = req.file.originalname.replace(/\s+/g, "_");
    const existingFile = await prisma.fileRecord.findFirst({
      where: {
        projectId,
        name: rawCleanName,
      },
    });

    let targetFileName = rawCleanName;
    if (existingFile) {
      const extIndex = rawCleanName.lastIndexOf(".");
      if (extIndex !== -1) {
        const base = rawCleanName.slice(0, extIndex);
        const ext = rawCleanName.slice(extIndex);
        targetFileName = `${base}_${Date.now().toString().slice(-4)}${ext}`;
      } else {
        targetFileName = `${rawCleanName}_${Date.now().toString().slice(-4)}`;
      }
    }

    const storageProvider = getStorageProvider();
    const uploadResult = await storageProvider.upload({
      fileName: targetFileName,
      mimeType: req.file.mimetype,
      buffer: req.file.buffer,
      userFolder,
      projectFolder,
      userId,
      projectId,
    });

    const fileRecord = await prisma.fileRecord.create({
      data: {
        name: uploadResult.key.split("/").pop() || req.file.originalname,
        originalName: req.file.originalname,
        mimeType: req.file.mimetype,
        size: uploadResult.size,
        url: uploadResult.url,
        r2Key: uploadResult.key,
        projectId,
        userId,
      },
    });

    return res.status(201).json({
      success: true,
      message: "File uploaded successfully!",
      provider: storageProvider.name,
      file: {
        id: fileRecord.id,
        name: fileRecord.name,
        originalName: fileRecord.originalName,
        size: fileRecord.size,
        mimeType: fileRecord.mimeType,
        url: fileRecord.url,
        createdAt: fileRecord.createdAt,
      },
    });
  } catch (err) {
    console.error("Upload error:", err);
    return res.status(500).json({ error: "File upload failed: " + err.message });
  }
};

export const listFiles = async (req, res) => {
  try {
    const { projectId, search } = req.query;

    const whereClause = { userId: req.user.id };

    if (projectId) {
      whereClause.projectId = String(projectId);
    }

    if (search) {
      whereClause.originalName = {
        contains: String(search),
        mode: "insensitive",
      };
    }

    const files = await prisma.fileRecord.findMany({
      where: whereClause,
      include: {
        project: {
          select: { id: true, name: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json({ files });
  } catch (err) {
    return res.status(500).json({ error: "Failed to list files: " + err.message });
  }
};

export const deleteFile = async (req, res) => {
  try {
    const { id } = req.params;

    const file = await prisma.fileRecord.findFirst({
      where: { id, userId: req.user.id },
    });

    if (!file) {
      return res.status(404).json({ error: "File not found or not owned by you." });
    }

    const storageProvider = getStorageProvider();
    try {
      await storageProvider.delete(file.r2Key);
    } catch (e) {
      console.warn("Storage deletion warning:", e.message);
    }

    await prisma.fileRecord.delete({ where: { id } });

    return res.json({ message: "File deleted successfully." });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete file: " + err.message });
  }
};

export const getStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const [totalFiles, storageAggregate, totalProjects, totalKeys] = await Promise.all([
      prisma.fileRecord.count({ where: { userId } }),
      prisma.fileRecord.aggregate({
        where: { userId },
        _sum: { size: true },
      }),
      prisma.project.count({ where: { userId } }),
      prisma.apiKey.count({ where: { userId } }),
    ]);

    const totalBytes = storageAggregate._sum.size || 0;
    const totalMB = Number((totalBytes / (1024 * 1024)).toFixed(2));

    return res.json({
      totalFiles,
      totalBytes,
      totalMB,
      totalProjects,
      totalKeys,
    });
  } catch (err) {
    return res.status(500).json({ error: "Failed to get stats: " + err.message });
  }
};
