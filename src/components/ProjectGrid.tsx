import { motion } from 'framer-motion'
import ProjectCard from './ProjectCard'

const projects = [
  { category: 'Brand Identity', title: 'Aura Studio', year: '2026', image: '/space-1.jpg' },
  { category: 'Web Experience', title: 'Meridian Digital', year: '2026', image: '/space-2.jpg' },
  { category: 'Print & Editorial', title: 'Calla Magazine', year: '2025', image: '/space-3.jpg' },
  { category: 'Environmental', title: 'Veld Architecture', year: '2025', image: '/space-4.jpg' },
]

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
}

export default function ProjectGrid() {
  return (
    <section id="work" className="px-8 pb-24 max-w-6xl mx-auto">
      <div className="border-b border-border pb-2 mb-8">
        <span className="font-mono text-xs uppercase tracking-widest text-muted">Selected Work</span>
      </div>
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="grid grid-cols-1 md:grid-cols-2 gap-4"
      >
        {projects.map((p, i) => (
          <ProjectCard key={i} category={p.category} title={p.title} year={p.year} image={p.image} />
        ))}
      </motion.div>
    </section>
  )
}
