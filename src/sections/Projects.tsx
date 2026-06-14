import { motion } from 'framer-motion'
import { FiArrowUpRight, FiLock } from 'react-icons/fi'
import { FaAppStore, FaGooglePlay } from 'react-icons/fa'
import { projects } from '../data/projects'

export function Projects() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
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
            Featured Projects
          </h2>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-10%' }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          {projects.map((project) => {
            const hasLinks = project.links && (project.links.appStore || project.links.googlePlay || project.links.github)

            return (
              <motion.div
                key={project.id}
                variants={cardVariants}
                className="flex flex-col justify-between p-8 border border-page-border rounded-2xl bg-card-bg hover:border-page-text transition-all duration-300 group shadow-sm"
              >
                <div>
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
                </div>

                <div>
                  {/* Tech Stack Badges */}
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

                  {/* Links & CTA Row */}
                  <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-page-border/55">
                    {project.links?.appStore && (
                      <a
                        href={project.links.appStore}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase border border-page-border rounded-lg bg-page-bg hover:bg-page-text hover:text-page-bg transition-colors duration-200 cursor-pointer"
                      >
                        <FaAppStore className="text-sm" /> App Store
                      </a>
                    )}
                    {project.links?.googlePlay && (
                      <a
                        href={project.links.googlePlay}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wider uppercase border border-page-border rounded-lg bg-page-bg hover:bg-page-text hover:text-page-bg transition-colors duration-200 cursor-pointer"
                      >
                        <FaGooglePlay className="text-xs" /> Google Play
                      </a>
                    )}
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
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
