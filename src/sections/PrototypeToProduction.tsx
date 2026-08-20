import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'

export function PrototypeToProduction() {
  const points = [
    'Refactoring AI-generated code',
    'Scalable architecture design',
    'Performance optimization',
    'Clean folder structures',
    'Production-grade React & React Native patterns',
    'Backend, API & database optimization',
  ]

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.98 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
        staggerChildren: 0.1,
      },
    },
  } as const

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.4 },
    },
  } as const

  return (
    <section className="py-24 border-t border-page-border/40 transition-colors duration-200 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-15%' }}
          className="bg-page-text text-page-bg rounded-2xl p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-xl"
        >
          {/* Subtle Background Art */}
          <div className="absolute right-0 top-0 w-96 h-96 bg-page-bg/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none" />
          <div className="absolute left-0 bottom-0 w-96 h-96 bg-page-bg/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Description Column */}
            <div className="lg:col-span-6 text-left flex flex-col items-start">
              <span className="text-[10px] font-bold tracking-widest uppercase opacity-75 border border-page-bg/30 px-3 py-1 rounded-full bg-page-bg/10 mb-6 font-sans">
                Value Addition
              </span>
              
              <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight mb-6">
                From Prototype <br className="hidden sm:inline" />
                to Production
              </h2>
              
              <p className="font-sans text-base sm:text-lg opacity-85 leading-relaxed">
                Many modern applications begin as AI-generated prototypes. While AI excels at rapid ideation, scaling that codebase requires architectural oversight. I help teams refactor and transform those initial prototypes into secure, scalable, and production-ready systems.
              </p>
            </div>

            {/* Right Points Grid Column */}
            <div className="lg:col-span-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                {points.map((point, idx) => (
                  <motion.div
                    key={idx}
                    variants={itemVariants}
                    className="flex items-center space-x-3.5 p-4 rounded-xl bg-page-bg/5 border border-page-bg/10 backdrop-blur-sm hover:bg-page-bg/10 transition-colors"
                  >
                    <div className="p-1 rounded-full bg-page-bg text-page-text flex items-center justify-center flex-shrink-0">
                      <FiCheck className="text-sm font-bold" />
                    </div>
                    <span className="font-sans text-sm font-semibold tracking-wide">
                      {point}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
