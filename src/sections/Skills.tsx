import { motion } from 'framer-motion'

export function Skills() {
  const skills = [
    {
      category: 'Programming Languages',
      items: ['JavaScript (ES6)', 'TypeScript', 'Java', 'Kotlin', 'SQL', 'OOP'],
    },
    {
      category: 'Libraries & Frameworks',
      items: [
        'React Native',
        'Redux',
        'RESTful API',
        'Firebase',
        'Social Authentication',
        'Google Cloud Platform (GCP)',
        'Expo CLI',
      ],
    },
    {
      category: 'Tools & Platforms',
      items: [
        'Git',
        'VS Code',
        'IntelliJ IDEA',
        'Xcode',
        'Android Studio',
        'Agile Development',
        'CI/CD (CircleCI)',
        'Copilot',
        'Cursor',
      ],
    },
    {
      category: 'Databases',
      items: ['MySQL', 'MongoDB'],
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

  const columnVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  } as const

  const badgeVariants = {
    hidden: { scale: 0.9, opacity: 0 },
    visible: {
      scale: 1,
      opacity: 1,
      transition: { type: 'spring', stiffness: 260, damping: 20 },
    },
  } as const

  return (
    <section id="skills" className="py-24 border-t border-page-border/40 transition-colors duration-200">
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
            Abilities
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mt-2">
            Technical Skillset
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-15%' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {skills.map((skillGroup, idx) => (
            <motion.div
              key={idx}
              variants={columnVariants}
              className="p-8 border border-page-border rounded-2xl bg-card-bg text-left hover:border-page-text transition-all duration-300 shadow-sm"
            >
              {/* Category Title */}
              <h3 className="font-display text-lg font-bold text-page-text mb-6 pb-3 border-b border-page-border/50">
                {skillGroup.category}
              </h3>

              {/* Badges Container */}
              <div className="flex flex-wrap gap-2.5">
                {skillGroup.items.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={badgeVariants}
                    whileHover={{ scale: 1.05 }}
                    className="px-3.5 py-1.5 text-sm font-semibold text-page-muted hover:text-page-text bg-page-bg border border-page-border hover:border-page-text rounded-lg transition-colors cursor-default select-none shadow-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
