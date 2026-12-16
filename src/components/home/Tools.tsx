import { motion } from 'framer-motion'
import { Image, PenTool, Palette, Type, Monitor, Sparkles } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import Container from '../ui/Container'
import SectionHeading from '../ui/SectionHeading'
import { fadeUp, stagger, viewportOnce } from '../../lib/motion'

const tools: { name: string; description: string; icon: LucideIcon }[] = [
  {
    name: 'Adobe Photoshop',
    description: 'Photo editing, compositing and visual retouching.',
    icon: Image,
  },
  {
    name: 'Adobe Illustrator',
    description: 'Vector graphics, logos and scalable illustrations.',
    icon: PenTool,
  },
  {
    name: 'Adobe InDesign',
    description: 'Layouts for posters, brochures and print materials.',
    icon: Type,
  },
  {
    name: 'Figma',
    description: 'Digital design, layouts and collaborative workflows.',
    icon: Monitor,
  },
  {
    name: 'Canva',
    description: 'Quick social graphics and branded content.',
    icon: Palette,
  },
  {
    name: 'CorelDRAW',
    description: 'Vector design and print-ready artwork.',
    icon: Sparkles,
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
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <tool.icon className="h-5 w-5" aria-hidden="true" />
              </span>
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
