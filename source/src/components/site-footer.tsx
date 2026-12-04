import { Link } from '@tanstack/react-router'

import { Logo, navItems } from '@/components/site-header'

export function SiteFooter() {
  return (
    <footer className="mt-20 border-t bg-ink text-primary-foreground">
      <div className="mx-auto grid max-w-content gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="[&_a]:text-primary-foreground [&_.text-primary]:text-sun">
            <Logo />
          </div>
          <p className="max-w-sm text-sm text-primary-foreground/70">
            A free, independent companion for South African university students. No sign-up,
            no fees — just the information you need, closer to you.
          </p>
          <p className="max-w-sm text-xs text-primary-foreground/55">
            Student Companion is not affiliated with, or endorsed by, any university, NSFAS or
            government department. Always confirm important dates and requirements with the
            official source.
          </p>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold text-sun">Explore</h2>
          <ul className="space-y-2 text-sm text-primary-foreground/75">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="hover:text-primary-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="mb-3 text-sm font-semibold text-sun">About</h2>
          <ul className="space-y-2 text-sm text-primary-foreground/75">
            <li>
              <Link to="/terms" className="hover:text-primary-foreground">
                Terms of Use
              </Link>
            </li>
            <li>
              <Link to="/privacy" className="hover:text-primary-foreground">
                Privacy Policy
              </Link>
            </li>
            <li>
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noreferrer"
                className="hover:text-primary-foreground"
              >
                Map data © OpenStreetMap contributors
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <p className="mx-auto max-w-content px-4 py-5 text-xs text-primary-foreground/50 sm:px-6">
          © {new Date().getFullYear()} Student Companion · Made for students in Mzansi 🇿🇦
        </p>
      </div>
    </footer>
  )
}
