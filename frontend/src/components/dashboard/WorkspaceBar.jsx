import React, { useState } from "react";

export default function WorkspaceBar({
  projects,
  selectedProjectId,
  onSelectProject,
  onCreateProject,
}) {
  const [newProjectName, setNewProjectName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newProjectName.trim()) return;
    onCreateProject(newProjectName.trim());
    setNewProjectName("");
  };

  return (
    <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
      <div className="flex items-center gap-3">
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          Active Workspace:
        </span>
        <select
          value={selectedProjectId}
          onChange={(e) => onSelectProject(e.target.value)}
          className="bg-white border border-slate-300 rounded-xl px-3.5 py-1.5 text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-xs"
        >
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      <form onSubmit={handleSubmit} className="flex items-center gap-2 w-full sm:w-auto">
        <input
          type="text"
          placeholder="New workspace / app..."
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
          className="bg-white border border-slate-300 rounded-full px-4 py-1.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 w-full sm:w-56"
        />
        <button
          type="submit"
          className="bg-slate-950 hover:bg-slate-800 text-white rounded-full px-4 py-1.5 text-xs font-semibold shrink-0 cursor-pointer transition-all"
        >
          + Add App
        </button>
      </form>
    </div>
  );
}
