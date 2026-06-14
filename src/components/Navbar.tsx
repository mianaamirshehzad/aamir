import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { ThemeToggle } from './ThemeToggle'
import type { Theme } from '../hooks/useTheme'

interface NavbarProps {
  theme: Theme
  toggleTheme: () => void
}

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Articles', href: '#articles' },
  { name: 'Contact', href: '#contact' },
]

export function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')
  const [scrolled, setScrolled] = useState(false)

  // Track page scroll to style navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Track active section on scroll
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -50% 0px', // triggers when the section is in the middle of viewport
      threshold: 0,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute('id')
          if (id) {
            setActiveSection(`#${id}`)
          }
        }
      })
    }, observerOptions)

    navItems.forEach((item) => {
      const el = document.querySelector(item.href)
      if (el) observer.observe(el)
    })

    return () => {
      navItems.forEach((item) => {
        const el = document.querySelector(item.href)
        if (el) observer.unobserve(el)
      })
    }
  }, [])

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    const targetElement = document.querySelector(href)
    if (targetElement) {
      setIsOpen(false)
      const offset = 80 // height of navbar
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
      
      // Manually set active hash since observer might not trigger exactly on quick scroll
      setActiveSection(href)
      window.history.pushState(null, '', href)
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-page-bg/85 backdrop-blur-md border-b border-page-border/60 py-4 shadow-sm'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-display font-bold text-xl tracking-tight text-page-text hover:opacity-85 transition-opacity"
        >
          Aamir Shehzad
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
          {navItems.map((item) => {
            const isActive = activeSection === item.href
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`relative px-4 py-2 font-sans text-sm font-medium tracking-wide transition-colors duration-200 hover:text-page-text rounded-full ${
                  isActive ? 'text-page-text' : 'text-page-muted'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-card-hover rounded-full -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {item.name}
              </a>
            )
          })}
        </nav>

        {/* Theme Toggle & Mobile Menu Trigger */}
        <div className="flex items-center space-x-4">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-full border border-page-border hover:bg-card-hover text-page-text transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[77px] bottom-0 bg-page-bg/95 backdrop-blur-lg z-40 md:hidden flex flex-col px-8 py-12 border-t border-page-border/40"
          >
            <nav className="flex flex-col space-y-6">
              {navItems.map((item, idx) => {
                const isActive = activeSection === item.href
                return (
                  <motion.a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className={`font-display text-2xl font-semibold tracking-wide transition-colors ${
                      isActive ? 'text-page-text pl-4 border-l-2 border-page-text' : 'text-page-muted'
                    }`}
                  >
                    {item.name}
                  </motion.a>
                )
              })}
            </nav>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-auto pt-8 border-t border-page-border/40 flex flex-col space-y-4"
            >
              <span className="text-xs tracking-wider text-page-muted uppercase font-sans">Social Profiles</span>
              <div className="flex gap-6">
                <a
                  href="https://www.linkedin.com/in/mianaamirshehzad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-medium hover:text-page-text text-page-muted transition-colors"
                >
                  LinkedIn
                </a>
                <a
                  href="https://github.com/mianaamirshehzad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-medium hover:text-page-text text-page-muted transition-colors"
                >
                  GitHub
                </a>
                <a
                  href="https://x.com/mian_aamirs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-sm font-medium hover:text-page-text text-page-muted transition-colors"
                >
                  X / Twitter
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
