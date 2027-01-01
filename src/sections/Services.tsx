import { motion } from 'framer-motion'
import { FiSmartphone, FiLayers, FiServer, FiTool, FiZap, FiRefreshCw } from 'react-icons/fi'

interface ServiceItem {
  icon: React.ReactNode
  title: string
  description: string
  deliverables: string[]
}

export function Services() {
  const services: ServiceItem[] = [
    { icon: <FiTool className="text-2xl text-page-text" />, title: 'React Native Bug Fixes', description: 'Get help diagnosing and resolving issues in an existing iOS or Android app, from broken builds to defects in core user flows.', deliverables: ['Android and iOS build troubleshooting', 'UI, navigation, and runtime bugs', 'Dependency and native SDK conflicts'] },
    { icon: <FiSmartphone className="text-2xl text-page-text" />, title: 'Mobile App Development', description: 'Build new React Native screens and cross-platform features that fit your product, codebase, and release process.', deliverables: ['React Native with TypeScript', 'Navigation and state management', 'App Store and Google Play release support'] },
    { icon: <FiServer className="text-2xl text-page-text" />, title: 'API & Backend Integration', description: 'Connect mobile applications to backend services, data sources, and third-party platforms with reliable integration flows.', deliverables: ['REST API and GraphQL integration', 'Node.js and Express.js services', 'Firebase and authentication'] },
    { icon: <FiLayers className="text-2xl text-page-text" />, title: 'Feature Development', description: 'Turn an agreed requirement or design into a maintainable feature, with clear scope and practical delivery milestones.', deliverables: ['Reusable TypeScript components', 'Payments and push notifications', 'Real-time features with Socket.io'] },
    { icon: <FiZap className="text-2xl text-page-text" />, title: 'App Maintenance', description: 'Keep an existing application stable as dependencies, operating systems, SDKs, and product requirements change.', deliverables: ['Dependency and SDK updates', 'Performance and UX improvements', 'Release and production support'] },
    { icon: <FiRefreshCw className="text-2xl text-page-text" />, title: 'Codebase Improvement', description: 'Improve an existing implementation incrementally, focusing on readability, maintainability, and safer future delivery.', deliverables: ['Code review and cleanup', 'Component and module organization', 'Practical technical recommendations'] },
  ]
  const containerVariants = { hidden: {}, visible: { transition: { staggerChildren: 0.1 } } } as const
  const cardVariants = { hidden: { y: 30, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } } } as const

  return (
    <section id="services" className="py-24 border-t border-page-border/40 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div className="mb-14 text-left" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-20%' }} transition={{ duration: 0.5 }}>
          <span className="text-xs font-semibold tracking-widest text-page-muted uppercase font-sans">How I Can Help</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mt-2">Engineering Services</h2>
          <p className="font-sans text-page-muted mt-4 max-w-2xl leading-relaxed">Focused development support for teams with an existing mobile app, a feature to ship, or a production issue to resolve. Work is scoped before implementation begins.</p>
        </motion.div>
        <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-15%' }}>
          {services.map((service) => (
            <motion.div key={service.title} variants={cardVariants} className="p-7 border border-page-border rounded-xl bg-card-bg hover:border-page-text transition-all duration-300 flex flex-col items-start text-left group">
              <div className="p-3.5 rounded-lg border border-page-border bg-page-bg mb-5 group-hover:border-page-text transition-colors">{service.icon}</div>
              <h3 className="font-display text-lg font-bold text-page-text mb-3">{service.title}</h3>
              <p className="font-sans text-sm text-page-muted leading-relaxed mb-5">{service.description}</p>
              <ul className="mt-auto space-y-2">{service.deliverables.map((item) => <li key={item} className="text-xs text-page-muted flex items-start gap-2"><span className="text-page-text mt-0.5">✓</span>{item}</li>)}</ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
