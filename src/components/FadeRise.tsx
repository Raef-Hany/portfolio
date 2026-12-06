import { motion } from 'framer-motion'
import { type ReactNode } from 'react'
import { useReducedMotion } from '@/lib/useReducedMotion'

interface FadeRiseProps {
  children: ReactNode
  delay?: number
  className?: string
}

export default function FadeRise({ children, delay = 0, className }: FadeRiseProps) {
  const reduced = useReducedMotion()
  if (reduced) return <div className={className}>{children}</div>
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.8, ease: 'easeOut', delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
