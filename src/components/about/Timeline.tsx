'use client'

import { motion } from 'framer-motion'
import { timelineReveal } from '@/lib/animations'
import type { TimelineEntry } from '@/data/timeline'

export function Timeline({ items }: { items: TimelineEntry[] }) {
  return (
    <div className="space-y-0">
      {items.map((item, i) => (
        <motion.div
          key={item.year + item.title}
          custom={i}
          variants={timelineReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="timeline-item grid grid-cols-[104px_1px_1fr] sm:grid-cols-[164px_1px_1fr] gap-x-5 sm:gap-x-8 pb-10 sm:pb-12 last:pb-0"
        >
          {/* Year */}
          <div className="text-xs sm:text-sm font-medium text-[var(--color-text-muted)] pt-1.5 text-right leading-snug">
            {item.year}
          </div>

          {/* Line + dot */}
          <div className="relative bg-white/[0.12]">
            <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.4)]" />
          </div>

          {/* Content */}
          <div className="rounded-xl border border-white/[0.08] bg-[var(--color-bg-secondary)] p-5 sm:p-6">
            <h3
              className="text-lg text-[var(--color-text-primary)]"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {item.title}
            </h3>
            <p className="text-sm text-[var(--color-accent-warm)] mt-0.5">{item.company}</p>
            <p className="text-sm text-[var(--color-text-muted)] mt-2 leading-relaxed">
              {item.description}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  )
}
