import { Github, Twitter, Linkedin } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

// Platform links point to on-page section anchors
// Company/Docs/Legal point to negentrophi.ai pages or relevant on-page destinations
const footerLinks = [
  {
    group: 'Platform',
    links: [
      { label: 'Capabilities', route: '/#capabilities' },
      { label: 'Use Cases', route: '/#usecases' },
      { label: 'How It Works', route: '/#platform' }, // Linked to platform layer
      { label: 'Pricing', route: '/#pricing' },
    ],
  },
  {
    group: 'Company',
    links: [
      { label: 'About Negentrophi', route: '/about' },
      { label: 'Blog', route: '/blog' },
      { label: 'Careers', route: '/careers' },
      { label: 'Contact', route: '/contact' },
    ],
  },
  {
    group: 'Docs',
    links: [
      { label: 'Platform Foundations', route: '/docs/foundations' },
      { label: 'Connector Ecosystem', route: '/docs/ecosystem' },
      { label: 'Governance & Security', route: '/docs/security' },
      { label: 'Deployment Options', route: '/docs/deployment' },
    ],
  },
  {
    group: 'Legal',
    links: [
      { label: 'Privacy Policy', route: '/privacy' },
      { label: 'Terms of Service', route: '/terms' },
      { label: 'Security', route: '/security' },
      { label: 'Compliance', route: '/compliance' },
    ],
  },
]

const socialLinks = [
  { Icon: Github, href: 'https://github.com/negentrophi', label: 'GitHub' },
  { Icon: Twitter, href: 'https://twitter.com/negentrophi', label: 'Twitter' },
  { Icon: Linkedin, href: 'https://linkedin.com/company/negentrophi', label: 'LinkedIn' },
]

export default function Footer() {
  const { pathname, hash } = useLocation()

  const handleLinkClick = (to) => {
    // If navigating to the exact same place (path + hash), manually scroll
    const [path, h] = to.split('#')
    const targetHash = h ? '#' + h : ''

    if (pathname === path && hash === targetHash) {
      if (targetHash) {
        const element = document.getElementById(h)
        if (element) element.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="bg-navy border-t border-white/8">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link to="/" onClick={() => handleLinkClick('/')} className="flex items-baseline gap-0.5 mb-3">
              <span className="text-xl font-black text-white tracking-tight">NX</span>
              <span className="text-xl font-black text-gold">π</span>
            </Link>
            <p className="text-g500 text-xs leading-relaxed mb-4">
              Zero-Latency Intelligence for the Enterprise. Built by Negentrophi AI.
            </p>
            <div className="flex gap-3">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 rounded-lg border flex items-center justify-center text-g400 hover:text-white hover:border-white/20 transition-all duration-200"
                  style={{
                    background: 'var(--glass-bg)',
                    backdropFilter: 'var(--glass-blur)',
                    WebkitBackdropFilter: 'var(--glass-blur)',
                    borderColor: 'var(--glass-border)',
                  }}
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {footerLinks.map(({ group, links }) => (
            <div key={group}>
              <div className="text-xs font-bold text-g500 uppercase tracking-widest mb-4">{group}</div>
              <ul className="space-y-2.5">
                {links.map(({ label, href, external, route }) => (
                  <li key={label}>
                    {route ? (
                      <Link
                        to={route}
                        onClick={() => handleLinkClick(route)}
                        className="text-g500 hover:text-white text-sm transition-colors"
                      >
                        {label}
                      </Link>
                    ) : (
                      <a
                        href={href}
                        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="text-g500 hover:text-white text-sm transition-colors"
                      >
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-g500 text-xs">
            © 2026 Negentrophi AI. All rights reserved. NXπ is a product of Negentrophi Inc.
          </p>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-teal animate-pulse" />
            <span className="text-xs text-g500">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
