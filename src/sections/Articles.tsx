import { motion } from 'framer-motion'
import { FiExternalLink, FiLinkedin } from 'react-icons/fi'

export function Articles() {
  return (
    <section id="articles" className="py-24 border-t border-page-border/40 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-20%' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-3xl mx-auto text-center border border-page-border bg-card-bg p-8 sm:p-12 lg:p-16 rounded-2xl shadow-sm hover:border-page-text transition-all duration-300 group"
        >
          {/* Linked Icon Badge */}
          <div className="inline-flex p-3 rounded-full border border-page-border bg-page-bg text-page-muted group-hover:text-page-text group-hover:border-page-text transition-colors duration-300 mb-6">
            <FiLinkedin className="text-2xl" />
          </div>

          {/* Section Header */}
          <span className="block text-xs font-semibold tracking-widest text-page-muted uppercase font-sans mb-3">
            Publications
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mb-6">
            Articles & Insights
          </h2>

          {/* Description */}
          <p className="font-sans text-base sm:text-lg text-page-muted leading-relaxed mb-8 max-w-xl mx-auto">
            I regularly share engineering insights, React Native development experiences, and software architecture discussions on LinkedIn. Connect with me to stay updated on modern mobile development practices.
          </p>

          {/* CTA Button */}
          <a
            href="https://www.linkedin.com/in/mianaamirshehzad/recent-activity/articles/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-page-text text-page-bg hover:opacity-90 font-sans font-semibold rounded-lg transition-all duration-200 cursor-pointer shadow-sm"
          >
            Read My Articles
            <FiExternalLink className="text-sm" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
