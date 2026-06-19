import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { MessageCircle, FlaskConical } from 'lucide-react'
import PageHeader from '@/components/ui/PageHeader'
import EspecialidadCard from '@/components/especialidades/EspecialidadCard'
import { ESPECIALIDADES, CONSULTA_PRECIO } from '@/data/especialidades'
import { waLink, SITE } from '@/lib/site'
import { stagger } from '@/lib/motion'
import { useTitle } from '@/lib/useTitle'

export default function Especialidades() {
  useTitle('Especialidades médicas')

  return (
    <>
      <PageHeader
        breadcrumb="Especialidades"
        eyebrow="Atención integral"
        title={<>Nuestras <span className="gradient-text">especialidades médicas</span></>}
        subtitle={`Cuidamos tu bienestar en cada etapa de la vida. Consultas desde S/ ${CONSULTA_PRECIO} con profesionales dedicados.`}
      />

      <section className="container-x py-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {ESPECIALIDADES.map((e) => (
            <EspecialidadCard key={e.id} e={e} />
          ))}
        </motion.div>

        {/* Banda de llamada a la acción */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          className="mt-12 flex flex-col items-center justify-between gap-6 rounded-[2rem] bg-brand-gradient-soft p-8 sm:flex-row sm:p-10"
        >
          <div className="max-w-xl">
            <h3 className="font-display text-2xl font-bold text-ink">
              ¿No sabes qué especialista necesitas?
            </h3>
            <p className="mt-2 text-ink/60">
              Escríbenos y te orientamos. También puedes complementar tu consulta con nuestro
              laboratorio clínico en el mismo centro.
            </p>
          </div>
          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto">
            <a
              href={waLink(`Hola ${SITE.fullName}, necesito orientación sobre qué especialista debo ver. 🩺`)}
              target="_blank"
              rel="noreferrer"
              className="btn-primary"
            >
              <MessageCircle size={18} /> Consultar por WhatsApp
            </a>
            <Link to="/laboratorio" className="btn-outline">
              <FlaskConical size={18} /> Ver laboratorio
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  )
}
