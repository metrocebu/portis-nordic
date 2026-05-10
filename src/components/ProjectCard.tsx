import { motion } from 'framer-motion'

interface ProjectCardProps {
  category: string
  title: string
  year: string
  image: string
}

const itemVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] as const },
  },
}

export default function ProjectCard({ category, title, year, image }: ProjectCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      className="group border border-border hover:border-foreground transition-all duration-200 cursor-pointer"
    >
      <div className="overflow-hidden aspect-[4/3]">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover grayscale group-hover:scale-[1.03] transition-transform duration-500 ease-out"
        />
      </div>
      <div className="p-6 flex items-end justify-between border-t border-border">
        <div>
          <span className="font-mono text-xs text-muted block mb-1">{category}</span>
          <h3 className="text-sm font-semibold tracking-tight text-foreground">{title}</h3>
        </div>
        <span className="font-mono text-xs text-muted">{year}</span>
      </div>
    </motion.div>
  )
}
