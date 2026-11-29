import { prisma } from "../config/db.js";

export const listProjects = async (req, res) => {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: req.user.id },
      include: {
        _count: {
          select: { files: true, apiKeys: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return res.json({ projects });
  } catch (err) {
    return res.status(500).json({ error: "Failed to list projects: " + err.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || !name.trim()) {
      return res.status(400).json({ error: "Project name is required." });
    }

    const project = await prisma.project.create({
      data: {
        name: name.trim(),
        description: description?.trim() || null,
        userId: req.user.id,
      },
    });

    return res.status(201).json({ project });
  } catch (err) {
    return res.status(500).json({ error: "Failed to create project: " + err.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const { id } = req.params;

    const project = await prisma.project.findFirst({
      where: { id, userId: req.user.id },
    });

    if (!project) {
      return res.status(404).json({ error: "Project not found." });
    }

    await prisma.project.delete({ where: { id } });

    return res.json({ message: "Project deleted successfully." });
  } catch (err) {
    return res.status(500).json({ error: "Failed to delete project: " + err.message });
  }
};
