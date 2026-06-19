import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import EspecialidadCard from '@/components/especialidades/EspecialidadCard'
import { ESPECIALIDADES } from '@/data/especialidades'
import { stagger, viewportOnce } from '@/lib/motion'

export default function EspecialidadesHome() {
  // Muestra primero las marcadas como populares y completa hasta 6.
  const populares = [...ESPECIALIDADES]
    .sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)))
    .slice(0, 6)

  return (
    <section className="container-x py-20">
      <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Nuestras especialidades"
          title={<>Atención por <span className="gradient-text">especialidades</span></>}
          subtitle="Cuidamos tu bienestar integral en cada etapa de la vida, con profesionales dedicados."
        />
        <Link to="/especialidades" className="btn-ghost shrink-0">
          Ver todas las especialidades <ArrowRight size={18} />
        </Link>
      </div>

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {populares.map((e) => (
          <EspecialidadCard key={e.id} e={e} />
        ))}
      </motion.div>
    </section>
  )
}
