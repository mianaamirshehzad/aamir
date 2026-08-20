import { motion } from 'framer-motion'
import { FiSmartphone, FiLayers, FiServer, FiCpu, FiZap, FiMap } from 'react-icons/fi'

interface ServiceItem {
  icon: React.ReactNode
  title: string
  description: string
}

export function Services() {
  const services: ServiceItem[] = [
    {
      icon: <FiLayers className="text-2xl text-page-text" />,
      title: 'Full Stack Development',
      description: 'End-to-end frontend and backend development using modern technologies and robust architectural principles.',
    },
    {
      icon: <FiServer className="text-2xl text-page-text" />,
      title: 'Backend & API Development',
      description: 'Secure REST APIs, database integration, authentication schemes, and robust cloud services setup.',
    },
    {
      icon: <FiSmartphone className="text-2xl text-page-text" />,
      title: 'Mobile Development',
      description: 'Build scalable, maintainable, and highly polished mobile applications for both iOS and Android platforms with React Native.',
    },
    {
      icon: <FiCpu className="text-2xl text-page-text" />,
      title: 'AI Code Refactoring',
      description: 'Transform AI-generated prototypes, messy code, or boilerplate structures into modular, production-grade applications.',
    },
    {
      icon: <FiZap className="text-2xl text-page-text" />,
      title: 'Performance Optimization',
      description: 'Profile and resolve memory leaks, slow rendering times, heavy computations, and network bottleneck issues.',
    },
    {
      icon: <FiMap className="text-2xl text-page-text" />,
      title: 'Architecture Consulting',
      description: 'Design robust folder architectures, select proper state management options, and plan for project scale.',
    },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  } as const

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  } as const

  return (
    <section id="services" className="py-24 border-t border-page-border/40 transition-colors duration-200">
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
            Expertise
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mt-2">
            Services I Offer
          </h2>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-15%' }}
        >
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              variants={cardVariants}
              className="p-8 border border-page-border rounded-xl bg-card-bg hover:border-page-text transition-all duration-300 flex flex-col items-start text-left group"
            >
              {/* Icon Container */}
              <div className="p-3.5 rounded-lg border border-page-border bg-page-bg mb-6 group-hover:border-page-text transition-colors duration-300">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="font-display text-lg font-bold text-page-text mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-sm text-page-muted leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
