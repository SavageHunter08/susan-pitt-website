import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-text-primary text-white/90">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Navigate */}
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 mb-6">Navigate</h3>
            <ul className="space-y-3">
              {[
                { label: 'About', href: '/about' },
                { label: 'Expertise', href: '/expertise' },
                { label: 'Research', href: '/research' },
                { label: 'Contact', href: '/contact' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/45 hover:text-white transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 mb-6">Explore</h3>
            <ul className="space-y-3">
              {[
                { label: 'Advocacy', href: '/advocacy' },
                { label: 'Writing', href: '/writing' },
                { label: 'Media', href: '/media' },
                { label: 'Publications', href: '/research#publications' },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-white/45 hover:text-white transition-colors duration-300">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 mb-6">Connect</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://twitter.com/susieqp8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/45 hover:text-white transition-colors duration-300"
                >
                  Twitter / X
                </a>
              </li>
              <li>
                <a
                  href="https://medicine.umich.edu/dept/surgery/susan-pitt-md"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/45 hover:text-white transition-colors duration-300"
                >
                  University of Michigan
                </a>
              </li>
              <li>
                <a
                  href="mailto:susanpitt@med.umich.edu"
                  className="text-sm text-white/45 hover:text-white transition-colors duration-300"
                >
                  susanpitt@med.umich.edu
                </a>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-white/45 hover:text-white transition-colors duration-300">
                  Contact Form
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 mb-6">Info</h3>
            <div className="space-y-4">
              <p className="text-sm text-white/45 leading-relaxed">
                Associate Professor of Surgery
                <br />
                Vice Chair for Faculty Development
                <br />
                University of Michigan
              </p>
              <p className="text-sm text-white/45 leading-relaxed">
                1500 E. Medical Center Dr.
                <br />
                Ann Arbor, MI 48109
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/8 flex flex-col md:flex-row items-center justify-between gap-4">
          <Link href="/" className="font-display text-lg font-bold text-white tracking-display">
            Susan C. Pitt, MD, MPHS
          </Link>
          <p className="text-xs text-white/25 font-mono">
            &copy; {new Date().getFullYear()} Susan C. Pitt. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
