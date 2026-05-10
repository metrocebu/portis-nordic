import { motion } from 'framer-motion'

export default function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background"
    >
      <div className="max-w-6xl mx-auto px-8 h-14 flex items-center justify-between">
        <span className="font-mono text-xs uppercase tracking-widest">Nordic Space</span>
        <div className="flex items-center gap-8">
          <a
            href="#work"
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-foreground transition-colors duration-200"
          >
            Work
          </a>
          <a
            href="#contact"
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-foreground transition-colors duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </motion.nav>
  )
}
