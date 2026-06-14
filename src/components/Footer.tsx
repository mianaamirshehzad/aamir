import { FiLinkedin, FiGithub, FiTwitter } from 'react-icons/fi'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-page-border/60 bg-page-bg py-12 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Branding & Role */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-display font-bold text-lg text-page-text">Aamir Shehzad</span>
          <span className="font-sans text-xs tracking-wider text-page-muted uppercase mt-0.5">React Native Engineer</span>
        </div>

        {/* Social Links */}
        <div className="flex items-center space-x-6">
          <a
            href="https://www.linkedin.com/in/mianaamirshehzad/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full border border-page-border hover:bg-card-hover text-page-muted hover:text-page-text transition-all duration-200 cursor-pointer"
          >
            <FiLinkedin className="text-lg" />
          </a>
          <a
            href="https://github.com/mianaamirshehzad"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full border border-page-border hover:bg-card-hover text-page-muted hover:text-page-text transition-all duration-200 cursor-pointer"
          >
            <FiGithub className="text-lg" />
          </a>
          <a
            href="https://x.com/mian_aamirs"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X / Twitter"
            className="p-2 rounded-full border border-page-border hover:bg-card-hover text-page-muted hover:text-page-text transition-all duration-200 cursor-pointer"
          >
            <FiTwitter className="text-lg" />
          </a>
        </div>

        {/* Copyright */}
        <div className="font-sans text-xs text-page-muted">
          &copy; {currentYear} Aamir Shehzad. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
