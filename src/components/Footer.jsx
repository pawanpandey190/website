import { Github, Twitter, Linkedin } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

const footerLinks = [
  {
    group: 'Platform',
    links: [
      { label: 'Capabilities', route: '/platform#capabilities' },
      { label: 'Use Cases', route: '/platform#use-cases' },
      { label: 'How It Works', route: '/platform#how-it-works' },
      { label: 'Pricing', route: '/pricing' },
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
    group: 'Resources',
    links: [
      { label: 'Documentation', route: '/docs' },
      { label: 'Security', route: '/security' },
      { label: 'Trust Center', route: '/security' },
      { label: 'Release Notes', route: '/blog' },
    ],
  },
  {
    group: 'Legal',
    links: [
      { label: 'Privacy Policy', route: '/privacy' },
      { label: 'Terms of Service', route: '/terms' },
      { label: 'Compliance', route: '/security' },
      { label: 'Cookie Policy', route: '/privacy' },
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
    <footer className="bg-[var(--color-navy)] text-white pt-24 pb-12">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-20">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" onClick={() => handleLinkClick('/')} className="flex items-baseline gap-0.5 mb-8">
              <span className="text-2xl font-bold text-white tracking-tighter">NX</span>
              <span className="text-2xl font-bold text-white">π</span>
            </Link>
            <p className="text-white/60 text-sm leading-relaxed mb-10 max-w-xs font-medium">
              Zero-Latency Intelligence for the Enterprise. Built by Negentrophi AI.
            </p>
            <div className="flex gap-6">
              {socialLinks.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-white/40 hover:text-white transition-colors"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {footerLinks.map(({ group, links }) => (
            <div key={group}>
              <div className="text-[11px] font-bold text-white/40 uppercase tracking-widest mb-8">{group}</div>
              <ul className="space-y-4">
                {links.map(({ label, route }) => (
                  <li key={label}>
                    <Link
                      to={route}
                      onClick={() => handleLinkClick(route)}
                      className="text-white/60 hover:text-white text-sm font-medium transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-12">
            <p className="text-white/30 text-xs font-medium">
              © 2026 Negentrophi AI. All rights reserved.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)] animate-pulse" />
              <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest">All systems operational</span>
            </div>
          </div>
          
          <div className="flex items-center gap-8">
            <Link to="/privacy" className="text-white/30 hover:text-white text-xs font-medium transition-colors">Privacy</Link>
            <Link to="/terms" className="text-white/30 hover:text-white text-xs font-medium transition-colors">Terms</Link>
            <Link to="/security" className="text-white/30 hover:text-white text-xs font-medium transition-colors">Security</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
