import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router'
import { ChevronDown, Plus, X, Boxes } from 'lucide-react'
import Logo from '../ui/Logo'
import { useCloud } from "../../context/CloudContext.jsx";

export default function Header() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const {
    user,
    logout,
    projects,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
  } = useCloud();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleMobileLogout = () => {
    logout();
    closeMenu();
    navigate('/login');
  };

  const [showNewWorkspace, setShowNewWorkspace] = useState(false);
  const [newWorkspaceName, setNewWorkspaceName] = useState("");

  const handleCreateWorkspace = (e) => {
    e.preventDefault();
    if (!newWorkspaceName.trim()) return;
    createProject(newWorkspaceName.trim());
    setNewWorkspaceName("");
    setShowNewWorkspace(false);
  };

  const publicNav = [
    { to: '/how-it-works', label: 'How it works' },
    { to: '/api-docs', label: 'API Docs' },
  ];

  const loggedInNav = [
    { to: '/files', label: 'Files & Assets' },
    { to: '/keys', label: 'API Keys' },
    { to: '/api-docs', label: 'API Docs' },
  ];

  const currentNav = user ? loggedInNav : publicNav;

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-[#EEEAFB] transition-all duration-200">
        <div className="mx-auto flex h-13 max-w-7xl items-center justify-between px-3.5 sm:px-8 gap-2">
          {/* Brand Logo & Workspace Switcher */}
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <Logo />

            {user && (
              <div className="flex items-center gap-1 sm:gap-1.5 pl-2 sm:pl-3 border-l border-zinc-300 min-w-0">
                <div className="relative inline-block max-w-[110px] sm:max-w-[200px]">
                  <select
                    value={selectedProjectId || ""}
                    onChange={(e) => setSelectedProjectId(e.target.value)}
                    className="appearance-none bg-white hover:bg-zinc-50 border border-zinc-300 rounded-lg pl-2 pr-6 py-1 text-xs sm:text-sm font-semibold text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer shadow-2xs transition-colors w-full truncate"
                  >
                    {projects?.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-3.5 h-3.5 text-zinc-500 absolute right-1.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <button
                  type="button"
                  onClick={() => setShowNewWorkspace(true)}
                  className="w-6 h-6 rounded-md bg-white hover:bg-zinc-50 border border-zinc-300 flex items-center justify-center text-zinc-700 hover:text-zinc-950 transition-colors cursor-pointer shadow-2xs shrink-0"
                  title="Create new workspace"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-8 min-[901px]:flex"
          >
            <div className="flex items-center gap-7">
              {currentNav.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition-colors hover:text-purple ${isActive
                      ? 'font-semibold text-purple'
                      : 'text-ink/80 hover:text-purple'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </div>

            {/* User Auth Actions */}
            <div className="flex items-center gap-2.5">
              {user ? (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2 bg-white/70 border border-zinc-200/80 rounded-full pl-1.5 pr-3 py-1 shadow-2xs">
                    <div className="w-5 h-5 rounded-full bg-indigo-600 text-white font-bold text-[11px] flex items-center justify-center">
                      {(user.name || user.email || 'U')[0].toUpperCase()}
                    </div>
                    <span className="text-xs font-semibold text-zinc-800">
                      {user.name || user.email}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="bg-transparent hover:bg-white text-zinc-700 hover:text-zinc-950 border border-zinc-300 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all cursor-pointer"
                  >
                    Sign out
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="bg-transparent hover:bg-white text-zinc-800 border border-zinc-300 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all"
                  >
                    Sign in
                  </Link>
                  <Link
                    to="/register"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-4.5 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-mint hover:text-ink hover:shadow-md hover:shadow-mint/20"
                  >
                    Get API Key →
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex size-9 sm:size-10 items-center justify-center rounded-full border border-ink/10 bg-white/50 text-ink transition-colors hover:bg-paper min-[901px]:hidden shrink-0"
          >
            <span className="sr-only">{menuOpen ? 'Close' : 'Menu'}</span>
            <div className="flex flex-col gap-1.5">
              <span
                className={`h-0.5 w-4 rounded-full bg-ink transition-all duration-300 ${menuOpen ? 'translate-y-2 rotate-45' : ''
                  }`}
              />
              <span
                className={`h-0.5 w-4 rounded-full bg-ink transition-all duration-300 ${menuOpen ? 'opacity-0' : ''
                  }`}
              />
              <span
                className={`h-0.5 w-4 rounded-full bg-ink transition-all duration-300 ${menuOpen ? '-translate-y-2 -rotate-45' : ''
                  }`}
              />
            </div>
          </button>
        </div>

        {/* Mobile Navigation Dropdown */}
        {menuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            onKeyDown={(event) => {
              if (event.key === 'Escape') closeMenu()
            }}
            className="border-b border-ink/10 bg-white/95 px-6 py-6 shadow-xl backdrop-blur-lg min-[901px]:hidden"
          >
            <div className="flex flex-col gap-4">
              {currentNav.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `py-2 text-base font-medium transition-colors ${isActive ? 'font-semibold text-purple' : 'text-ink'
                    }`
                  }
                >
                  {label}
                </NavLink>
              ))}
              <div className="pt-2 border-t border-zinc-200/60 flex flex-col gap-2">
                {user ? (
                  <>
                    <button
                      onClick={handleMobileLogout}
                      className="w-full text-center py-2 text-xs font-semibold text-zinc-600 hover:text-zinc-950 cursor-pointer"
                    >
                      Sign out ({user.name || user.email})
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      to="/register"
                      onClick={closeMenu}
                      className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-2.5 text-sm font-semibold text-white"
                    >
                      Get API Key →
                    </Link>
                    <Link
                      to="/login"
                      onClick={closeMenu}
                      className="w-full text-center py-2 text-xs font-medium text-zinc-700 hover:text-zinc-950"
                    >
                      Sign in
                    </Link>
                  </>
                )}
              </div>
            </div>
          </nav>
        )}
      </header>

      {/* New Workspace Modal */}
      {showNewWorkspace && (
        <div
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4 z-50"
          onClick={() => setShowNewWorkspace(false)}
        >
          <div
            className="bg-white border border-zinc-200 rounded-3xl p-6 w-full max-w-sm shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setShowNewWorkspace(false)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-zinc-700 p-1 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
                <Boxes className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-zinc-950">
                  New Storage Workspace
                </h3>
                <p className="text-[11px] text-zinc-500">
                  Organize files and keys for a new app
                </p>
              </div>
            </div>

            <form onSubmit={handleCreateWorkspace} className="space-y-4 mt-4">
              <div>
                <label className="block text-xs font-semibold text-zinc-700 mb-1">
                  Workspace Name
                </label>
                <input
                  type="text"
                  autoFocus
                  required
                  placeholder="e.g. Mobile App Staging"
                  value={newWorkspaceName}
                  onChange={(e) => setNewWorkspaceName(e.target.value)}
                  className="w-full bg-white border border-zinc-300 rounded-xl px-3.5 py-2 text-xs text-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewWorkspace(false)}
                  className="px-3.5 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-zinc-950 hover:bg-zinc-800 text-white rounded-lg px-4 py-1.5 text-xs font-semibold shadow-xs cursor-pointer"
                >
                  Create Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
