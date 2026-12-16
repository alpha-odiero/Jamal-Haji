import { motion } from 'framer-motion'
import type { ReactNode } from 'react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

function ToolBadge({ bg, fg, children }: { bg: string; fg: string; children: ReactNode }) {
  return (
    <span
      className="inline-flex h-12 w-12 items-center justify-center rounded-xl font-display text-sm font-extrabold tracking-tight"
      style={{ backgroundColor: bg, color: fg }}
      aria-hidden="true"
    >
      {children}
    </span>
  )
}

function FigmaIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-12 w-12" aria-hidden="true">
      <rect width="24" height="24" rx="6" fill="#1E1E1E" />
      <circle cx="14" cy="8" r="2.25" fill="#1ABCFE" />
      <path d="M9.5 10.25a2.25 2.25 0 1 1 0-4.5h2.25v4.5H9.5Z" fill="#F24E1E" />
      <path d="M9.5 14.75a2.25 2.25 0 1 1 0-4.5h2.25v4.5H9.5Z" fill="#A259FF" />
      <path d="M9.5 19.25a2.25 2.25 0 0 1 0-4.5h2.25v2.25a2.25 2.25 0 0 1-2.25 2.25Z" fill="#0ACF83" />
      <path d="M11.75 5.75H14a2.25 2.25 0 0 1 0 4.5h-2.25v-4.5Z" fill="#FF7262" />
    </svg>
  )
}

const tools: { name: string; description: string; icon: ReactNode }[] = [
  {
    name: 'Adobe Photoshop',
    description: 'Photo editing, compositing and visual retouching.',
    icon: <ToolBadge bg="#001E36" fg="#31A8FF">Ps</ToolBadge>,
  },
  {
    name: 'Adobe Illustrator',
    description: 'Vector graphics, logos and scalable illustrations.',
    icon: <ToolBadge bg="#330000" fg="#FF9A00">Ai</ToolBadge>,
  },
  {
    name: 'Adobe InDesign',
    description: 'Layouts for posters, brochures and print materials.',
    icon: <ToolBadge bg="#49021F" fg="#FF3366">Id</ToolBadge>,
  },
  {
    name: 'Figma',
    description: 'Digital design, layouts and collaborative workflows.',
    icon: <FigmaIcon />,
  },
  {
    name: 'Canva',
    description: 'Quick social graphics and branded content.',
    icon: (
      <span
        className="inline-flex h-12 w-12 items-center justify-center rounded-xl"
        style={{ background: 'linear-gradient(135deg, #00C4CC, #7D2AE8)' }}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
          <path
            d="M15.5 14.5c-1 1.8-2.8 3-4.9 3-2.8 0-4.6-2-4.6-4.8 0-3.3 2.4-6.2 5.3-6.2 1.4 0 2.4.7 2.4 1.8 0 1.6-1.5 2.7-3.2 3.1.3.8 1 1.3 2 1.3 1 0 1.9-.4 2.7-1.2l.3 3Z"
            fill="white"
          />
        </svg>
      </span>
    ),
  },
  {
    name: 'CorelDRAW',
    description: 'Vector design and print-ready artwork.',
    icon: <ToolBadge bg="#0F3D1E" fg="#6CC24A">Cdr</ToolBadge>,
  },
]

export default function Tools() {
  return (
    <section id="tools" className="py-12 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Tools"
          title={
            <>
              The tools behind
              <br className="hidden sm:block" /> the work.
            </>
          }
        />

        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {tools.map((tool) => (
            <motion.article
              key={tool.name}
              variants={fadeUp}
              className="group rounded-2xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
            >
              <div className="transition-transform duration-300 group-hover:scale-105">{tool.icon}</div>
              <h3 className="mt-4 font-display text-lg font-bold tracking-tight text-ink">
                {tool.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{tool.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </Container>
    </section>
  )
}
