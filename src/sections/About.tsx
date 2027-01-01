import { motion } from 'framer-motion'

export function About() {
  const stats = [
    { title: '4+ Years', label: 'Professional Experience', description: 'Building and maintaining software across mobile and web products.' },
    { title: 'iOS & Android', label: 'Cross-platform Delivery', description: 'React Native applications and production release workflows.' },
    { title: 'Node.js', label: 'Backend Integration', description: 'API services, authentication, real-time features, and data workflows.' },
    { title: 'Product Teams', label: 'Engineering Collaboration', description: 'Working with design, QA, and engineering to ship dependable features.' },
  ]
  const fadeIn = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } } as const

  return (
    <section id="about" className="py-24 border-t border-page-border/40 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div className="mb-14 text-left" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-20%' }} variants={fadeIn}>
          <span className="text-xs font-semibold tracking-widest text-page-muted uppercase font-sans">Profile</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mt-2">About Me</h2>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div className="lg:col-span-7 flex flex-col space-y-5 text-left" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-20%' }} variants={fadeIn}>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-page-text">Mobile-first engineering, backed by full-stack experience.</h3>
            <p className="font-sans text-page-muted leading-relaxed">I am a Software Engineer with 4+ years of professional experience building and maintaining production applications. My strongest area is React Native development, working with TypeScript, navigation, state management, native build workflows, API integrations, push notifications, and app releases.</p>
            <p className="font-sans text-page-muted leading-relaxed">I also work with Node.js and Express.js services, Firebase, real-time communication, and third-party integrations. My focus is on maintainable code, reliable releases, clear communication, and solving the practical problems that appear when software reaches real users.</p>
            <p className="font-sans text-page-muted leading-relaxed">I enjoy joining an existing product, understanding its codebase, and helping a team ship the next feature or resolve a difficult issue—not just starting projects from scratch.</p>
            <div className="pt-2 flex flex-wrap gap-2">{['React Native', 'TypeScript', 'Node.js', 'Express.js', 'Firebase', 'REST APIs', 'GraphQL', 'App Store Releases'].map((tag) => <span key={tag} className="px-3.5 py-1.5 text-xs font-medium text-page-muted border border-page-border rounded-full bg-card-bg">{tag}</span>)}</div>
          </motion.div>
          <motion.div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4 w-full" initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-20%' }} variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.12 } } }}>
            {stats.map((stat) => <motion.div key={stat.label} variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } }} className="p-5 border border-page-border rounded-xl bg-card-bg text-left hover:border-page-text transition-all duration-300 group"><div className="font-display text-xl font-bold text-page-text">{stat.title}</div><div className="font-sans text-xs font-semibold text-page-muted uppercase tracking-wider mt-1 mb-2">{stat.label}</div><p className="font-sans text-sm text-page-muted leading-relaxed">{stat.description}</p></motion.div>)}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
