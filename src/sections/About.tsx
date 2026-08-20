import { motion } from 'framer-motion'

export function About() {
  const stats = [
    {
      title: '4+ Years',
      label: 'Experience',
      description: 'Shipping mobile & web applications.',
    },
    {
      title: 'Full Stack',
      label: 'Development',
      description: 'Frontend, backend services, REST APIs, and databases.',
    },
    {
      title: 'Mobile',
      label: 'Engineering',
      description: 'React Native apps for iOS & Android.',
    },
    {
      title: 'Remote',
      label: 'Friendly',
      description: 'Collaborating across global distributed teams.',
    },
  ]

  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  } as const

  return (
    <section id="about" className="py-24 border-t border-page-border/40 transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-16 text-left"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-20%' }}
          variants={fadeIn}
        >
          <span className="text-xs font-semibold tracking-widest text-page-muted uppercase font-sans">
            Profile
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mt-2">
            About Me
          </h2>
        </motion.div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Bio Text */}
          <motion.div
            className="lg:col-span-6 flex flex-col space-y-6 text-left"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20%' }}
            variants={fadeIn}
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-page-text">
              Software engineering across the full stack.
            </h3>
            <p className="font-sans text-page-muted leading-relaxed">
              I am a software engineer with 4+ years of experience building production software across the stack — web applications, mobile applications, backend services, REST APIs, database integration, authentication, and third-party integrations. I work primarily with React, React Native, TypeScript, and the Node.js ecosystem.
            </p>
            <p className="font-sans text-page-muted leading-relaxed">
              I understand a feature from the UI layer through the API, business logic, database, and deployment. My work covers clean, modular architecture, state management, performance optimization, and debugging and maintaining existing applications — always with a production-focused mindset.
            </p>
            <div className="pt-4 flex flex-wrap gap-4">
              <span className="px-3.5 py-1 text-xs font-medium text-page-muted border border-page-border rounded-full bg-card-bg">
                Clean Architecture
              </span>
              <span className="px-3.5 py-1 text-xs font-medium text-page-muted border border-page-border rounded-full bg-card-bg">
                TypeScript
              </span>
              <span className="px-3.5 py-1 text-xs font-medium text-page-muted border border-page-border rounded-full bg-card-bg">
                Production Focused
              </span>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20%' }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: {
                  staggerChildren: 0.15,
                },
              },
            }}
          >
            {stats.map((stat, idx) => (
              <motion.div
                key={idx}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
                } as const}
                className="p-6 border border-page-border rounded-xl bg-card-bg text-left hover:border-page-text transition-all duration-300 group"
              >
                <motion.div
                  variants={{
                    hidden: { opacity: 0, x: -15 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
                  }}
                  className="font-display text-2xl font-bold text-page-text group-hover:tracking-wide transition-all duration-200"
                >
                  {stat.title}
                </motion.div>
                <div className="font-sans text-xs font-semibold text-page-muted uppercase tracking-wider mt-1 mb-2">
                  {stat.label}
                </div>
                <p className="font-sans text-sm text-page-muted leading-relaxed">
                  {stat.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
