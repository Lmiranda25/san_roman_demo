import { motion } from 'framer-motion'
import {
  Stethoscope,
  HeartPulse,
  Flower2,
  Baby,
  Pill,
  Smile,
  Apple,
  Brain,
  Star,
  MessageCircle,
  type LucideIcon,
} from 'lucide-react'
import type { Especialidad } from '@/types'
import { waLink, SITE } from '@/lib/site'
import { fadeUp } from '@/lib/motion'
import { CONSULTA_PRECIO } from '@/data/especialidades'

// Mapa de nombre de icono (en los datos) → componente de lucide-react.
const ICONOS: Record<string, LucideIcon> = {
  Stethoscope,
  HeartPulse,
  Flower2,
  Baby,
  Pill,
  Smile,
  Apple,
  Brain,
}

export default function EspecialidadCard({ e }: { e: Especialidad }) {
  const Icon = ICONOS[e.icono] ?? Stethoscope
  const msg = waLink(
    `Hola ${SITE.fullName}, quisiera reservar una cita de ${e.nombre}. 🩺`,
  )

  return (
    <motion.article
      variants={fadeUp}
      whileHover={{ y: -6 }}
      className="card group flex h-full flex-col p-6 transition-shadow hover:shadow-glow"
    >
      <div className="flex items-start justify-between">
        <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient-soft text-brand-blue transition-transform group-hover:scale-110 group-hover:bg-brand-gradient group-hover:text-white">
          <Icon size={26} />
        </div>
        {e.popular && (
          <span className="chip bg-amber-100 text-amber-700">
            <Star size={12} className="fill-amber-500 text-amber-500" /> Popular
          </span>
        )}
      </div>

      <h3 className="mt-5 font-display text-lg font-bold text-ink">{e.nombre}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink/60">{e.descripcion}</p>

      <ul className="mt-4 flex flex-1 flex-wrap content-start gap-1.5">
        {e.atiende.map((t) => (
          <li
            key={t}
            className="rounded-full bg-mist px-2.5 py-1 text-xs font-medium text-ink/60"
          >
            {t}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between border-t border-ink/5 pt-4">
        <div>
          <span className="text-xs text-ink/50">Consulta desde</span>
          <p className="font-display text-2xl font-extrabold text-ink">S/ {CONSULTA_PRECIO}</p>
        </div>
        <a href={msg} target="_blank" rel="noreferrer" className="btn-outline h-10 px-4 text-sm">
          <MessageCircle size={16} /> Reservar
        </a>
      </div>
    </motion.article>
  )
}
