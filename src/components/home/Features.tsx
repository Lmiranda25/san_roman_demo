import { motion } from 'framer-motion'
import { Stethoscope, FlaskConical, HeartPulse, Award, Users, Clock3 } from 'lucide-react'
import SectionHeading from '@/components/ui/SectionHeading'
import { stagger, fadeUp, viewportOnce } from '@/lib/motion'

const FEATURES = [
  {
    icon: Stethoscope,
    title: 'Atención por especialidades',
    desc: 'Contamos con 8 especialidades médicas para cuidar tu salud y la de tu familia.',
  },
  {
    icon: FlaskConical,
    title: 'Laboratorio clínico',
    desc: 'Análisis confiables con resultados a tiempo, en el mismo centro y sin traslados.',
  },
  {
    icon: Clock3,
    title: 'Atención el mismo día',
    desc: 'Consulta y exámenes en una sola visita. Sin esperas innecesarias.',
  },
  {
    icon: HeartPulse,
    title: 'Enfoque preventivo',
    desc: 'Promovemos el diagnóstico temprano para cuidar tu salud a tiempo.',
  },
  {
    icon: Award,
    title: 'Calidad y precios justos',
    desc: 'Atención de calidad a un costo accesible para todas las familias.',
  },
  {
    icon: Users,
    title: 'Trato humano y cercano',
    desc: 'Te acompañamos en cada paso con calidez y profesionalismo.',
  },
]

export default function Features() {
  return (
    <section className="container-x py-20">
      <SectionHeading
        center
        eyebrow="¿Por qué elegirnos?"
        title={<>Razones para confiar en <span className="gradient-text">San Román</span></>}
        subtitle="Cuidamos cada detalle para que tu experiencia sea simple, cercana y de calidad."
      />

      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {FEATURES.map((f) => (
          <motion.div
            key={f.title}
            variants={fadeUp}
            whileHover={{ y: -6 }}
            className="card group p-7 transition-shadow hover:shadow-glow"
          >
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-gradient-soft text-brand-blue transition-transform group-hover:scale-110 group-hover:bg-brand-gradient group-hover:text-white">
              <f.icon size={26} />
            </div>
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.desc}</p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
