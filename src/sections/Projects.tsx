import { useRef, useState } from 'react'
import type { KeyboardEvent, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiArrowUpRight, FiExternalLink, FiGlobe, FiLock, FiSmartphone, FiYoutube } from 'react-icons/fi'
import { FaAppStore, FaGooglePlay } from 'react-icons/fa'
import { projects, type ProjectCategory } from '../data/projects'
import { TiltCard } from '../components/TiltCard'

const categories: { id: ProjectCategory; label: string; icon: ReactNode }[] = [
  { id: 'mobile', label: 'Mobile Apps', icon: <FiSmartphone className="text-sm" /> },
  { id: 'web', label: 'Web Projects', icon: <FiGlobe className="text-sm" /> },
]

const linkButtons: { key: 'appStore' | 'googlePlay' | 'github' | 'website' | 'youtube'; label: string; icon: ReactNode }[] = [
  { key: 'appStore', label: 'App Store', icon: <FaAppStore className="text-sm" /> },
  { key: 'googlePlay', label: 'Google Play', icon: <FaGooglePlay className="text-xs" /> },
  { key: 'website', label: 'Live Site', icon: <FiExternalLink className="text-sm" /> },
  { key: 'youtube', label: 'Watch Preview', icon: <FiYoutube className="text-sm" /> },
]

const linkButtonClass =
  'flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase border border-page-border rounded-lg bg-page-bg hover:bg-page-text hover:text-page-bg transition-colors duration-200 cursor-pointer'

const stackRows: { key: 'frontend' | 'backend' | 'database' | 'infrastructure' | 'integrations'; label: string }[] = [
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'database', label: 'Database' },
  { key: 'infrastructure', label: 'Infrastructure' },
  { key: 'integrations', label: 'Integrations' },
]

function toEmbedUrl(url: string): string {
  const match = url.match(/[?&]v=([^&]+)/)
  return match ? `https://www.youtube.com/embed/${match[1]}` : url
}

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('mobile')
  const tabRefs = useRef<Record<ProjectCategory, HTMLButtonElement | null>>({
    mobile: null,
    web: null,
  })

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
    exit: {
      opacity: 0,
      y: -12,
      transition: { duration: 0.2, ease: 'easeOut' },
    },
  } as const

  const cardVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  } as const

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>) {
    const ids = categories.map((category) => category.id)
    const currentIndex = ids.indexOf(e.currentTarget.id.replace('projects-tab-', '') as ProjectCategory)
    let nextIndex: number | null = null

    switch (e.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % ids.length
        break
      case 'ArrowLeft':
      case 'ArrowUp':
        nextIndex = (currentIndex - 1 + ids.length) % ids.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = ids.length - 1
        break
    }

    if (nextIndex === null) return
    e.preventDefault()
    const nextCategory = ids[nextIndex]
    setActiveCategory(nextCategory)
    tabRefs.current[nextCategory]?.focus()
  }

  const visibleProjects = projects[activeCategory]

  return (
    <section id="projects" className="py-24 border-t border-page-border/40 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-left"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.5 }}
        >
          <span className="text-xs font-semibold tracking-widest text-page-muted uppercase font-sans">
            Case Studies
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mt-2">
            Selected Projects
          </h2>
          <p className="font-sans text-page-muted mt-4 max-w-2xl leading-relaxed">A selection of mobile and web products, highlighting the platforms, integrations, and technologies used to deliver them.</p>
        </motion.div>

        {/* Category Toggle */}
        <div
          role="tablist"
          aria-label="Project categories"
          className="inline-flex items-center gap-1 p-1.5 mb-16 max-w-full border border-page-border rounded-xl bg-card-bg shadow-sm"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id

            return (
              <button
                key={category.id}
                ref={(el) => {
                  tabRefs.current[category.id] = el
                }}
                type="button"
                role="tab"
                id={`projects-tab-${category.id}`}
                aria-selected={isActive}
                aria-controls="projects-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveCategory(category.id)}
                onKeyDown={handleTabKeyDown}
                className={`relative px-4 sm:px-5 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-page-text focus-visible:ring-offset-2 focus-visible:ring-offset-page-bg cursor-pointer ${
                  isActive ? 'text-page-bg' : 'text-page-muted hover:text-page-text'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="projects-tab-indicator"
                    className="absolute inset-0 rounded-lg bg-page-text"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-2">
                  {category.icon}
                  {category.label}
                </span>
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <div id="projects-panel" role="tabpanel" aria-labelledby={`projects-tab-${activeCategory}`}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory}
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-10%' }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-8"
            >
              {visibleProjects.map((project) => {
                const hasLinks = !!(
                  project.links &&
                  (project.links.appStore ||
                    project.links.googlePlay ||
                    project.links.github ||
                    project.links.website ||
                    project.links.youtube)
                )

                return (
                  <TiltCard key={project.id} className="h-full">
                    <motion.div
                      variants={cardVariants}
                      className="h-full flex flex-col justify-between p-8 border border-page-border rounded-2xl bg-card-bg hover:border-page-text transition-all duration-300 group shadow-sm hover:shadow-card"
                    >
                    <div>
                      {project.links?.youtube && (
                        <div className="relative aspect-video overflow-hidden rounded-xl border border-page-border mb-6 bg-page-bg">
                          <iframe
                            src={toEmbedUrl(project.links.youtube)}
                            title={`${project.name} preview video`}
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                            referrerPolicy="strict-origin-when-cross-origin"
                            className="absolute inset-0 w-full h-full"
                          />
                        </div>
                      )}

                      {/* Header Row */}
                      <div className="flex items-start justify-between mb-4">
                        <h3 className="font-display text-2xl font-bold text-page-text group-hover:opacity-95 transition-opacity">
                          {project.name}
                        </h3>
                        {!hasLinks && (
                          <span className="flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-semibold text-page-muted uppercase tracking-wider border border-page-border rounded bg-page-bg">
                            <FiLock className="text-xs" /> Private
                          </span>
                        )}
                      </div>

                      {/* Description */}
                      <p className="font-sans text-sm sm:text-base text-page-muted leading-relaxed mb-6 text-left">
                        {project.description}
                      </p>

                      {/* App Screenshots */}
                      {project.screenshots?.length ? (
                        <div className="mb-7">
                          <div className="flex items-center justify-between mb-3">
                            <span className="text-[10px] font-semibold tracking-widest text-page-muted uppercase">
                              App Screenshots
                            </span>
                            <span className="text-[10px] text-page-muted">
                              {project.screenshots.length} screens
                            </span>
                          </div>
                          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                            {project.screenshots.map((screenshot, index) => (
                              <a
                                key={screenshot}
                                href={screenshot}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.name} screenshot ${index + 1}`}
                                className="block overflow-hidden rounded-lg border border-page-border bg-page-bg aspect-[3/5] focus:outline-none focus-visible:ring-2 focus-visible:ring-page-text"
                              >
                                <img
                                  src={screenshot}
                                  alt={`${project.name} app screen ${index + 1}`}
                                  loading="lazy"
                                  className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
                                />
                              </a>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <div>
                      {/* Engineering Stack */}
                      {project.stack ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 mb-8">
                          {stackRows.map(({ key, label }) => {
                            const value = project.stack?.[key]
                            if (!value) return null
                            return (
                              <div key={key} className="text-left">
                                <div className="text-[10px] font-semibold tracking-widest text-page-muted uppercase mb-0.5">
                                  {label}
                                </div>
                                <div className="text-sm font-medium text-page-text">
                                  {value}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      ) : (
                        <div className="flex flex-wrap gap-2 mb-8">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 text-xs font-medium text-page-text bg-page-bg border border-page-border rounded-md"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Links & CTA Row */}
                      <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-page-border/55">
                        {linkButtons.map(({ key, label, icon }) => {
                          const href = project.links?.[key]
                          if (!href) return null
                            return (
                              <a
                                key={key}
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={linkButtonClass}
                              >
                                {icon} {label}
                              </a>
                            )
                          })}
                        {!hasLinks && (
                          <div className="flex items-center justify-between w-full">
                            <span className="text-xs text-page-muted italic">
                              Deployment restricted under NDA.
                            </span>
                            <a
                              href="#contact"
                              className="flex items-center gap-1 text-xs font-bold text-page-text hover:underline"
                            >
                              Request Details <FiArrowUpRight />
                            </a>
                          </div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </TiltCard>
              )
            })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
