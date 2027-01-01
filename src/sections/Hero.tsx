import { lazy, Suspense, useState } from 'react'
import { motion } from 'framer-motion'
import { FiLinkedin, FiGithub, FiTwitter, FiArrowRight, FiMail } from 'react-icons/fi'
import profileImgPath from '../assets/hero.jpg'

const HeroScene = lazy(() => import('../components/HeroScene').then((m) => ({ default: m.HeroScene })))

export function Hero() {
  const [imageError, setImageError] = useState(false)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
  } as const
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  } as const

  const handleScrollTo = (e: React.MouseEvent<HTMLButtonElement>, targetId: string) => {
    e.preventDefault()
    document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-28 pb-16 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 w-full grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <motion.div className="md:col-span-7 flex flex-col items-start text-left order-2 md:order-1" variants={containerVariants} initial="hidden" animate="visible">
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-3 mb-6">
            <span className="px-3.5 py-1 text-xs font-semibold tracking-wider text-page-muted uppercase border border-page-border rounded-full bg-card-bg">Software Engineer</span>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-page-muted"><span className="w-2 h-2 rounded-full bg-emerald-500" />Open to remote roles & contract projects</span>
          </motion.div>

          <motion.h1 variants={itemVariants} className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl text-page-text tracking-tight mb-2 leading-none">Aamir Shehzad</motion.h1>
          <motion.h2 variants={itemVariants} className="font-display text-2xl sm:text-3xl text-page-muted font-medium mb-6">Software Engineer · React Native</motion.h2>

          <motion.p variants={itemVariants} className="font-sans text-base sm:text-lg text-page-muted max-w-xl mb-4 leading-relaxed">
            I build and ship production-ready software, specializing in React Native applications for iOS and Android, backed by practical experience with Node.js, Express.js, APIs, and Firebase.
          </motion.p>
          <motion.p variants={itemVariants} className="font-sans text-base text-page-muted max-w-xl mb-8 leading-relaxed">
            With 4+ years of professional experience, I help product teams deliver mobile features, integrate third-party services, resolve production issues, and turn requirements into reliable software.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row flex-wrap gap-3 w-full sm:w-auto mb-8">
            <button onClick={(e) => handleScrollTo(e, '#contact')} className="px-7 py-3.5 bg-page-text text-page-bg font-sans font-semibold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-sm">Discuss a Project <FiArrowRight /></button>
            <button onClick={(e) => handleScrollTo(e, '#projects')} className="px-7 py-3.5 bg-transparent border border-page-border hover:bg-card-hover text-page-text font-sans font-semibold rounded-lg transition-colors flex items-center justify-center cursor-pointer">View Projects</button>
            <a href="mailto:maamirshehzadpk@gmail.com" className="px-7 py-3.5 bg-transparent border border-page-border hover:bg-card-hover text-page-text font-sans font-semibold rounded-lg transition-colors flex items-center justify-center gap-2"><FiMail /> Email Me</a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 mb-8">
            {['4+ Years Experience', 'iOS & Android', 'Production Apps'].map((item) => <span key={item} className="text-xs font-semibold text-page-muted border border-page-border rounded-full px-3 py-1.5">{item}</span>)}
          </motion.div>

          <motion.div variants={itemVariants} className="flex items-center space-x-5">
            <span className="text-xs font-semibold tracking-wider text-page-muted uppercase mr-1">Connect</span>
            <a href="https://www.linkedin.com/in/mianaamirshehzad/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="p-2 border border-page-border rounded-full text-page-muted hover:text-page-text hover:bg-card-hover transition-all"><FiLinkedin className="text-base" /></a>
            <a href="https://github.com/mianaamirshehzad" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="p-2 border border-page-border rounded-full text-page-muted hover:text-page-text hover:bg-card-hover transition-all"><FiGithub className="text-base" /></a>
            <a href="https://x.com/mian_aamirs" target="_blank" rel="noopener noreferrer" aria-label="X" className="p-2 border border-page-border rounded-full text-page-muted hover:text-page-text hover:bg-card-hover transition-all"><FiTwitter className="text-base" /></a>
          </motion.div>
        </motion.div>

        <motion.div className="md:col-span-5 flex justify-center order-1 md:order-2" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}>
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-page-border p-2 bg-page-bg shadow-sm">
            <div aria-hidden className="absolute -inset-16 sm:-inset-20"><Suspense fallback={null}><HeroScene /></Suspense></div>
            <div className="relative z-10 w-full h-full rounded-full overflow-hidden border border-page-border flex items-center justify-center bg-card-bg">
              {!imageError ? <img src={profileImgPath} onError={() => setImageError(true)} alt="Aamir Shehzad, Software Engineer" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" /> : <div className="w-full h-full flex flex-col items-center justify-center bg-card-bg text-page-text select-none"><span className="font-display font-bold text-6xl tracking-tighter">AS</span><span className="text-[10px] tracking-widest text-page-muted uppercase font-sans mt-2">Aamir Shehzad</span></div>}
            </div>
            <div aria-hidden className="absolute inset-0 rounded-full border border-dashed border-page-border/40 -m-3 animate-[spin_120s_linear_infinite]" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
