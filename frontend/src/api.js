const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";

function getHeaders() {
  const token = localStorage.getItem("oddsteal_cloud_token");
  const headers = {};
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  auth: {
    async register(email, password, name) {
      const res = await fetch(`${API_BASE}/api/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to register");
      if (data.token) {
        localStorage.setItem("oddsteal_cloud_token", data.token);
        localStorage.setItem("oddsteal_cloud_user", JSON.stringify(data.user));
      }
      return data;
    },

    async login(email, password) {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to login");
      if (data.token) {
        localStorage.setItem("oddsteal_cloud_token", data.token);
        localStorage.setItem("oddsteal_cloud_user", JSON.stringify(data.user));
      }
      return data;
    },

    logout() {
      localStorage.removeItem("oddsteal_cloud_token");
      localStorage.removeItem("oddsteal_cloud_user");
    },

    getUser() {
      const u = localStorage.getItem("oddsteal_cloud_user");
      return u ? JSON.parse(u) : null;
    },
  },

  projects: {
    async list() {
      const res = await fetch(`${API_BASE}/api/projects`, {
        headers: getHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to list projects");
      return data.projects || [];
    },

    async create(name, description) {
      const res = await fetch(`${API_BASE}/api/projects`, {
        method: "POST",
        headers: { ...getHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({ name, description }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create project");
      return data.project;
    },
  },

  keys: {
    async list(projectId) {
      const url = projectId
        ? `${API_BASE}/api/keys?projectId=${projectId}`
        : `${API_BASE}/api/keys`;
      const res = await fetch(url, { headers: getHeaders() });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to list keys");
      return data.apiKeys || [];
    },

    async create(projectId, name) {
      const res = await fetch(`${API_BASE}/api/keys`, {
        method: "POST",
        headers: { ...getHeaders(), "Content-Type": "application/json" },
        body: JSON.stringify({ projectId, name }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create key");
      return data.apiKey;
    },

    async delete(id) {
      const res = await fetch(`${API_BASE}/api/keys/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to revoke key");
      return data;
    },
  },

  files: {
    async list(projectId) {
      const url = projectId
        ? `${API_BASE}/api/files?projectId=${projectId}`
        : `${API_BASE}/api/files`;
      const res = await fetch(url, { headers: getHeaders() });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to list files");
      return data.files || [];
    },

    async upload(file, projectId) {
      const formData = new FormData();
      formData.append("file", file);
      if (projectId) {
        formData.append("projectId", projectId);
      }

      const res = await fetch(`${API_BASE}/api/files/upload`, {
        method: "POST",
        headers: getHeaders(),
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      return data;
    },

    async delete(id) {
      const res = await fetch(`${API_BASE}/api/files/${id}`, {
        method: "DELETE",
        headers: getHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete file");
      return data;
    },

    async getStats() {
      const res = await fetch(`${API_BASE}/api/files/stats`, {
        headers: getHeaders(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to get stats");
      return data;
    },
  },

  health: {
    async check() {
      try {
        const res = await fetch(`${API_BASE}/health`);
        return await res.json();
      } catch {
        return { status: "offline" };
      }
    },
  },
};
