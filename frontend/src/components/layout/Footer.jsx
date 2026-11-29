import { Link } from 'react-router'
import Logo from "../ui/Logo"

const navigation = [
  {
    title: 'Products',
    links: [
      { label: 'Our products', to: 'https://oddsteal.tech/products' },
      { label: 'Our approach', to: 'https://oddsteal.tech/approach' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Home', to: 'https://oddsteal.tech/' },
      { label: 'Our story', to: 'https://oddsteal.tech/about' },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-gray-950 text-white">
      {/* Company information strip */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-4xl px-6 py-5 md:py-8">
          <p className="flex flex-wrap items-center justify-center gap-x-3.5 gap-y-1.5 text-center text-[11px] leading-relaxed text-zinc-400 sm:gap-x-5 sm:text-xs">
            <span>Independent technology studio</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>Original products &amp; apps</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span>Built with intention</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="text-zinc-300">Multai, India</span>
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-5xl px-6 py-10 sm:px-8 md:py-10">
        {/* 4 Clean Columns - Minimalist typography without bullet noise or heavy cards */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 sm:grid-cols-2 sm:gap-x-8 md:grid-cols-4 md:gap-8">
          {navigation.map(({ title, links }) => (
            <nav key={title} aria-label={`Footer ${title.toLowerCase()}`}>
              <h2 className="mb-4 font-sans text-sm font-medium tracking-wide text-white">
                {title}
              </h2>
              <ul className="space-y-3">
                {links.map(({ label, to }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="text-sm text-zinc-400 transition-colors duration-150 hover:text-mint"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          {/* The Company Column */}
          <div>
            <h2 className="mb-4 font-sans text-sm font-medium tracking-wide text-white">
              The company
            </h2>
            <p className="text-sm leading-relaxed text-zinc-300">
              Independent by design.<br />
              <span className="text-zinc-400">Our own ideas.</span><br />
              <span className="text-zinc-400">Our own products.</span>
            </p>
            <p className="mt-3 text-xs font-medium text-mint">
              Make room for what matters.
            </p>
          </div>

          {/* Connect Column */}
          <div>
            <h2 className="mb-4 font-sans text-sm font-medium tracking-wide text-white">
              Connect
            </h2>
            <div className="flex flex-col gap-3">
              <a
                href="mailto:contact@oddsteal.tech"
                className="w-fit inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors duration-150 hover:text-mint"
              >
                <span>contact@oddsteal.tech</span>
              </a>
              <a
                href="https://www.linkedin.com/in/krishna-agrawal-310987192/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Krishna Agrawal on LinkedIn (opens in a new tab)"
                className="w-fit inline-flex items-center gap-1.5 text-sm text-zinc-400 transition-colors duration-150 hover:text-mint"
              >
                <span>LinkedIn</span>
                <span aria-hidden="true" className="text-xs">↗</span>
              </a>
              <div className="pt-1">
                <p className="text-sm font-medium text-zinc-300">Krishna Agrawal</p>
                <p className="text-xs text-zinc-500">Founder, Oddsteal</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Logo, Tagline & Copyright */}
        <div className="mt-10 flex flex-col justify-between gap-5 border-t border-white/10 pt-7 sm:mt-14 sm:flex-row sm:items-center sm:gap-6 sm:pt-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 sm:gap-x-4">
            <Logo footer dark />
            <span className="h-3.5 w-px bg-white/20" aria-hidden="true" />
            <p className="text-[11px] sm:text-xs text-zinc-400">
              Opportunity isn’t given. <span className="text-mint font-medium">It’s taken.</span>
            </p>
          </div>

          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} <span className="text-zinc-300">Oddsteal</span> · Independently built.
          </p>
        </div>
      </div>
    </footer>
  )
}
