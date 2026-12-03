import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const rm = useReducedMotion()
  return (
    <motion.div className={className} initial={rm ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
      {children}
    </motion.div>
  )
}
