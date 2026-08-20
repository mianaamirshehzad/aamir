import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiTwitter, FiArrowRight } from 'react-icons/fi'
import profileImgPath from '../assets/hero.jpg'

const HeroScene = lazy(() => import('../components/HeroScene').then((m) => ({ default: m.HeroScene })))


export function Hero() {
  const [imageError, setImageError] = useState(false)

  // Use import.meta.env.BASE_URL to resolve paths correctly in production and local dev
  // const profileImgPath = `${import.meta.env.BASE_URL}profile.jpg`
  

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      },
    },
  } as const

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  } as const

  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault()
    const targetElement = document.querySelector(targetId)
    if (targetElement) {
      const offset = 80
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - offset
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-12 transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        {/* Text Content */}
        <motion.div
          className="md:col-span-7 flex flex-col items-start text-left order-2 md:order-1"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Subtitle Badge */}
          <motion.span
            variants={itemVariants}
            className="px-3.5 py-1 text-xs font-semibold tracking-wider text-page-muted uppercase border border-page-border rounded-full bg-card-bg mb-6"
          >
            Software Engineer
          </motion.span>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-page-text tracking-tight mb-2 leading-none"
          >
            Aamir Shehzad
          </motion.h1>

          {/* Role */}
          <motion.h2
            variants={itemVariants}
            className="font-display text-2xl sm:text-3xl text-page-muted font-medium mb-6"
          >
            Software Engineer
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="font-sans text-base sm:text-lg text-page-muted max-w-xl mb-8 leading-relaxed"
          >
            I build reliable software across the frontend, backend, and mobile stack.
            <br />
            <br />
            From user interfaces and mobile applications to backend services, APIs, databases, authentication, and third-party integrations, I design and develop complete products end to end.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto mb-10"
          >
            <button
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="px-8 py-3.5 bg-page-text text-page-bg font-sans font-medium rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-sm"
            >
              Let's Work Together
              <FiArrowRight />
            </button>
            <button
              onClick={(e) => handleScrollTo(e, '#projects')}
              className="px-8 py-3.5 bg-transparent border border-page-border hover:bg-card-hover text-page-text font-sans font-medium rounded-lg transition-colors flex items-center justify-center cursor-pointer"
            >
              View Projects
            </button>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={itemVariants} className="flex items-center space-x-5">
            <span className="text-xs font-semibold tracking-wider text-page-muted uppercase mr-1">
              Connect
            </span>
            <a
              href="https://www.linkedin.com/in/mianaamirshehzad/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 border border-page-border rounded-full text-page-muted hover:text-page-text hover:bg-card-hover transition-all cursor-pointer"
            >
              <FiLinkedin className="text-base" />
            </a>
            <a
              href="https://github.com/mianaamirshehzad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 border border-page-border rounded-full text-page-muted hover:text-page-text hover:bg-card-hover transition-all cursor-pointer"
            >
              <FiGithub className="text-base" />
            </a>
            <a
              href="https://x.com/mian_aamirs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="p-2 border border-page-border rounded-full text-page-muted hover:text-page-text hover:bg-card-hover transition-all cursor-pointer"
            >
              <FiTwitter className="text-base" />
            </a>
          </motion.div>
        </motion.div>

        {/* Profile Image Column */}
        <motion.div
          className="md:col-span-5 flex justify-center order-1 md:order-2"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-page-border p-2 bg-page-bg shadow-sm">
            <div aria-hidden className="absolute -inset-16 sm:-inset-20">
              <Suspense fallback={null}>
                <HeroScene />
              </Suspense>
            </div>
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden border border-page-border flex items-center justify-center bg-card-bg">
              {!imageError ? (
                <img
                  src={profileImgPath}
                  onError={() => setImageError(true)}
                  alt="Aamir Shehzad"
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-card-bg text-page-text select-none">
                  <span className="font-display font-bold text-6xl tracking-tighter">AS</span>
                  <span className="text-[10px] tracking-widest text-page-muted uppercase font-sans mt-2">
                    Aamir Shehzad
                  </span>
                </div>
              )}
            </div>
            {/* Minimal Accent Orbit Rings */}
            <div className="absolute inset-0 rounded-full border border-dashed border-page-border/40 -m-3 animate-[spin_120s_linear_infinite]" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
