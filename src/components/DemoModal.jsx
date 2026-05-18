import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, Mail } from 'lucide-react'
import { useDemoModal } from '../context/DemoModalContext'

export default function DemoModal() {
  const { isDemoModalOpen, closeDemoModal } = useDemoModal()
  const [email, setEmail] = useState('')
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return

    // Simulate an API call
    setTimeout(() => {
      setIsSubmitted(true)
      
      // Auto-close and reset after a delay
      setTimeout(() => {
        closeDemoModal()
        setTimeout(() => {
          setIsSubmitted(false)
          setEmail('')
        }, 500)
      }, 3000)
    }, 800)
  }

  return (
    <AnimatePresence>
      {isDemoModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDemoModal}
            className="absolute inset-0 bg-black/40 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-md bg-[var(--color-navy)] rounded-3xl shadow-2xl border border-white/10 overflow-hidden"
          >
            {/* Subtle glow background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--boomi-blue)]/20 rounded-full blur-[80px]" />
            </div>

            <div className="relative p-8 md:p-10 z-10">
              <button 
                onClick={closeDemoModal}
                className="absolute top-6 right-6 text-white/40 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>

              {!isSubmitted ? (
                <div className="flex flex-col">
                  <div className="w-12 h-12 rounded-2xl bg-[var(--boomi-blue)]/20 border border-[var(--boomi-blue)]/30 flex items-center justify-center mb-6">
                    <Mail size={24} className="text-[var(--boomi-blue)]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2">Request a Demo</h3>
                  <p className="text-sm text-white/60 mb-8 leading-relaxed">
                    Enter your work email address below. Our team will reach out to schedule a personalized platform walkthrough.
                  </p>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <div className="relative">
                      <input 
                        type="email" 
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 focus:outline-none focus:border-[var(--boomi-blue)] focus:ring-1 focus:ring-[var(--boomi-blue)] transition-all"
                      />
                    </div>
                    <button 
                      type="submit"
                      className="w-full bg-white text-black font-bold tracking-widest uppercase text-xs py-4 rounded-xl hover:bg-zinc-200 transition-colors"
                    >
                      Continue
                    </button>
                  </form>
                  <p className="text-[10px] text-white/30 text-center mt-6 uppercase tracking-widest font-mono">
                    Enterprise Grade Security
                  </p>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-8"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white tracking-tight mb-3">Request Received</h3>
                  <p className="text-sm text-white/60 leading-relaxed">
                    Thank you. We will be in touch shortly to schedule your demo.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
