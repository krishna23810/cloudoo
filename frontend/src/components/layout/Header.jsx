import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import Logo from '../ui/Logo'
import { useCloud } from "../../context/CloudContext.jsx";

const navigation = [
  { to: '/how-it-works', label: 'How it works' },
  { to: '/api-docs', label: 'API Docs' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const { user, logout } = useCloud();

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
    <header className="sticky top-0 z-50 w-full border-b border-ink/10 bg-[#EEEAFB] transition-all duration-200">
      <div className="mx-auto flex h-13 max-w-7xl items-center justify-between px-6 sm:px-8">
        {/* Brand Logo */}
        <Logo />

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
                  onClick={logout}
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
          className="flex size-10 items-center justify-center rounded-full border border-ink/10 bg-white/50 text-ink transition-colors hover:bg-paper min-[901px]:hidden"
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
                    onClick={() => { logout(); closeMenu(); }}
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
  )
}

