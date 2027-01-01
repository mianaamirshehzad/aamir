import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSend, FiCheckCircle, FiAlertCircle, FiLinkedin, FiGithub, FiTwitter } from 'react-icons/fi'

// ============================================================================
// CONFIGURATION: Replace this placeholder ID with your actual Formspree ID.
// Create a form at https://formspree.io/ to get your ID.
// ============================================================================
// const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xoqpewny' 
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mqeownnj' 

export function Contact() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('submitting')

    const form = e.currentTarget
    const data = new FormData(form)

    try {
      const response = await fetch(FORMSPREE_ENDPOINT, {
        method: 'POST',
        body: data,
        headers: {
          Accept: 'application/json',
        },
      })

      if (response.ok) {
        setStatus('success')
        form.reset()
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const cardVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  } as const

  return (
    <section id="contact" className="py-24 border-t border-page-border/40 transition-colors duration-200">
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
            Get In Touch
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-page-text mt-2">
            Discuss Your Project
          </h2>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Side Info Panel */}
          <motion.div
            className="lg:col-span-5 text-left flex flex-col justify-between h-full"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20%' }}
            variants={cardVariants}
          >
            <div>
              <h3 className="font-display text-xl font-bold text-page-text mb-4">
                Collaboration & Inquiries
              </h3>
              <p className="font-sans text-sm sm:text-base text-page-muted leading-relaxed mb-8">
                Need a React Native feature built, an app issue investigated, or help integrating an API? Share a little about your product, the problem to solve, and your expected timeline. I can review the scope and discuss a practical next step.
              </p>
            </div>

            <div className="flex flex-col space-y-6">
              <span className="text-xs font-semibold uppercase tracking-wider text-page-muted font-sans">
                Direct Channels
              </span>
              <div className="grid grid-cols-1 gap-4">
                <a
                  href="https://www.linkedin.com/in/mianaamirshehzad/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 border border-page-border rounded-xl bg-card-bg hover:border-page-text transition-colors group"
                >
                  <div className="p-2.5 border border-page-border bg-page-bg rounded-lg text-page-muted group-hover:text-page-text transition-colors">
                    <FiLinkedin className="text-lg" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-page-text">LinkedIn</div>
                    <div className="font-sans text-xs text-page-muted">View Profile</div>
                  </div>
                </a>

                <a
                  href="https://github.com/mianaamirshehzad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 border border-page-border rounded-xl bg-card-bg hover:border-page-text transition-colors group"
                >
                  <div className="p-2.5 border border-page-border bg-page-bg rounded-lg text-page-muted group-hover:text-page-text transition-colors">
                    <FiGithub className="text-lg" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-page-text">GitHub</div>
                    <div className="font-sans text-xs text-page-muted">View Profile</div>
                  </div>
                </a>

                <a
                  href="https://x.com/mian_aamirs"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-4 p-4 border border-page-border rounded-xl bg-card-bg hover:border-page-text transition-colors group"
                >
                  <div className="p-2.5 border border-page-border bg-page-bg rounded-lg text-page-muted group-hover:text-page-text transition-colors">
                    <FiTwitter className="text-lg" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-bold text-page-text">X / Twitter</div>
                    <div className="font-sans text-xs text-page-muted">Follow</div>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div
            className="lg:col-span-7"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-20%' }}
            variants={cardVariants}
          >
            <div className="p-8 border border-page-border rounded-2xl bg-card-bg shadow-sm">
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center py-12 text-center text-left"
                  >
                    <FiCheckCircle className="text-5xl text-page-text mb-4" />
                    <h3 className="font-display text-xl font-bold text-page-text mb-2">Message Sent!</h3>
                    <p className="font-sans text-sm text-page-muted max-w-sm">
                      Thank you for reaching out. I'll review your inquiry and get back to you shortly.
                    </p>
                    <button
                      onClick={() => setStatus('idle')}
                      className="mt-6 px-6 py-2 border border-page-border hover:bg-page-text hover:text-page-bg text-page-text text-sm font-medium rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col space-y-6 text-left"
                  >
                    {/* Name Field */}
                    <div className="flex flex-col space-y-2">
                      <label htmlFor="name" className="text-xs font-semibold text-page-text uppercase tracking-wider font-sans">
                        Full Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-page-border bg-page-bg text-page-text text-sm font-sans focus:outline-none focus:border-page-text transition-colors duration-200"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email Field */}
                    <div className="flex flex-col space-y-2">
                      <label htmlFor="email" className="text-xs font-semibold text-page-text uppercase tracking-wider font-sans">
                        Email Address
                      </label>
                      <input
                        type="email"
                        name="email"
                        id="email"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-page-border bg-page-bg text-page-text text-sm font-sans focus:outline-none focus:border-page-text transition-colors duration-200"
                        placeholder="john@example.com"
                      />
                    </div>

                    {/* Message Field */}
                    <div className="flex flex-col space-y-2">
                      <label htmlFor="message" className="text-xs font-semibold text-page-text uppercase tracking-wider font-sans">
                        Message
                      </label>
                      <textarea
                        name="message"
                        id="message"
                        required
                        rows={5}
                        className="w-full px-4 py-3 rounded-lg border border-page-border bg-page-bg text-page-text text-sm font-sans focus:outline-none focus:border-page-text transition-colors duration-200 resize-none"
                        placeholder="Describe your project, timeline, and requirements..."
                      />
                    </div>

                    {/* Error Notice */}
                    {status === 'error' && (
                      <div className="flex items-center gap-2 p-4 border border-red-500/30 rounded-lg bg-red-500/5 text-red-500 text-xs font-semibold font-sans">
                        <FiAlertCircle className="text-base flex-shrink-0" />
                        <span>Something went wrong while sending your message. Please try again.</span>
                      </div>
                    )}

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="w-full py-3.5 bg-page-text text-page-bg font-sans font-medium rounded-lg hover:opacity-90 disabled:opacity-50 transition-opacity flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                    >
                      {status === 'submitting' ? (
                        <>
                          <div className="w-4 h-4 border-2 border-page-bg border-t-transparent rounded-full animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <FiSend />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
