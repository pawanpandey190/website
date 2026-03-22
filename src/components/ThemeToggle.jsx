import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle({ compact = false }) {
  const { isDark, toggle } = useTheme()

  if (compact) {
    // Icon + label for mobile menu.
    // Icon and label show the DESTINATION theme (what you'll switch TO), not the current state.
    // e.g. when isDark, shows Sun + "Light mode" → clicking switches to light.
    return (
      <button
        onClick={toggle}
        className="flex items-center gap-2 text-sm font-medium transition-colors"
        style={{ color: 'var(--g400)' }}
        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="sun"
              initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 90, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              <Sun size={16} />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={{ opacity: 0, rotate: 90, scale: 0.6 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
              transition={{ duration: 0.2 }}
            >
              <Moon size={16} />
            </motion.span>
          )}
        </AnimatePresence>
        {isDark ? 'Light mode' : 'Dark mode'}
      </button>
    )
  }

  // Pill toggle for desktop navbar
  return (
    <button
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative flex items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-1"
      style={{
        width: 52,
        height: 28,
        background: isDark
          ? 'rgba(109,40,217,0.18)'
          : 'rgba(245,158,11,0.12)',
        border: isDark
          ? '1px solid rgba(139,92,246,0.35)'
          : '1px solid rgba(245,158,11,0.30)',
        transition: 'background 0.35s ease, border-color 0.35s ease',
      }}
    >
      {/* Sliding knob */}
      <motion.div
        className="absolute rounded-full flex items-center justify-center"
        style={{
          width: 22,
          height: 22,
          background: isDark
            ? 'linear-gradient(135deg, #8B5CF6, #6D28D9)'
            : 'linear-gradient(135deg, #F59E0B, #FCD34D)',
          boxShadow: isDark
            ? '0 0 8px rgba(139,92,246,0.6)'
            : '0 0 8px rgba(245,158,11,0.5)',
        }}
        animate={{ x: isDark ? 3 : 27 }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isDark ? (
            <motion.span
              key="moon-icon"
              initial={{ opacity: 0, rotate: -30 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 30 }}
              transition={{ duration: 0.15 }}
              style={{ color: '#fff', display: 'flex' }}
            >
              <Moon size={11} strokeWidth={2.5} />
            </motion.span>
          ) : (
            <motion.span
              key="sun-icon"
              initial={{ opacity: 0, rotate: 30 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -30 }}
              transition={{ duration: 0.15 }}
              style={{ color: '#092137', display: 'flex' }}
            >
              <Sun size={11} strokeWidth={2.5} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </button>
  )
}
