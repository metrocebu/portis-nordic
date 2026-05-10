import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="pt-40 pb-24 px-8 max-w-6xl mx-auto">
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="font-mono text-xs uppercase tracking-widest text-muted block mb-8"
      >
        Design Studio — Est. 2026
      </motion.span>
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.4, 0, 0.2, 1] }}
        className="text-7xl font-extrabold tracking-tight leading-none text-foreground max-w-3xl"
      >
        Design that speaks before it&apos;s read.
      </motion.h1>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.25, ease: [0.4, 0, 0.2, 1] }}
        className="mt-8 text-base text-muted max-w-sm leading-relaxed"
      >
        A studio focused on clarity, precision, and visual restraint — rooted in the Nordic tradition of functional beauty.
      </motion.p>
    </section>
  )
}
