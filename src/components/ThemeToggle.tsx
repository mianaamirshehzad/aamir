import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon } from 'react-icons/fi'
import type { Theme } from '../hooks/useTheme'

interface ThemeToggleProps {
  theme: Theme
  toggleTheme: () => void
}

export function ThemeToggle({ theme, toggleTheme }: ThemeToggleProps) {
  return (
    <button
      onClick={toggleTheme}
      className="relative p-2.5 rounded-full border border-page-border hover:bg-card-hover transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-page-text focus:ring-offset-2 focus:ring-offset-page-bg cursor-pointer"
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={theme}
          initial={{ y: -10, opacity: 0, rotate: -45 }}
          animate={{ y: 0, opacity: 1, rotate: 0 }}
          exit={{ y: 10, opacity: 0, rotate: 45 }}
          transition={{ duration: 0.15 }}
          className="flex items-center justify-center text-page-text text-lg"
        >
          {theme === 'light' ? <FiMoon /> : <FiSun />}
        </motion.div>
      </AnimatePresence>
    </button>
  )
}
