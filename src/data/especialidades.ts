import type { Especialidad } from '@/types'

// Especialidades médicas del Centro Médico San Román.
// Tomadas de las campañas publicadas por el centro. El nombre del icono
// corresponde a un componente de lucide-react (ver ICONOS en el componente).
export const ESPECIALIDADES: Especialidad[] = [
  {
    id: 'medicina-general',
    nombre: 'Medicina General',
    icono: 'Stethoscope',
    descripcion:
      'Tu primer contacto con la salud. Diagnóstico, control y orientación integral para toda la familia.',
    atiende: ['Chequeos generales', 'Control de presión', 'Certificados médicos', 'Derivaciones'],
    popular: true,
  },
  {
    id: 'medicina-interna',
    nombre: 'Medicina Interna',
    icono: 'HeartPulse',
    descripcion:
      'Diagnóstico y tratamiento de enfermedades del adulto, con un enfoque integral y preventivo.',
    atiende: ['Diabetes', 'Hipertensión', 'Enfermedades crónicas', 'Control metabólico'],
  },
  {
    id: 'ginecologia',
    nombre: 'Ginecología',
    icono: 'Flower2',
    descripcion: 'Cuidado de la salud femenina en cada etapa de la vida, con calidez y confianza.',
    atiende: ['Control ginecológico', 'Papanicolaou', 'Planificación familiar', 'Menopausia'],
    popular: true,
  },
  {
    id: 'pediatria',
    nombre: 'Pediatría',
    icono: 'Baby',
    descripcion: 'Acompañamos el crecimiento y desarrollo saludable de niñas y niños.',
    atiende: ['Control de crecimiento', 'Vacunas', 'Infecciones comunes', 'Nutrición infantil'],
    popular: true,
  },
  {
    id: 'gastroenterologia',
    nombre: 'Gastroenterología',
    icono: 'Pill',
    descripcion: 'Especialistas en la salud del sistema digestivo para un mejor bienestar.',
    atiende: ['Gastritis', 'Reflujo', 'Colon irritable', 'Endoscopía'],
  },
  {
    id: 'odontologia',
    nombre: 'Odontología',
    icono: 'Smile',
    descripcion: 'Salud y estética dental con tecnología y un trato cercano.',
    atiende: ['Limpieza dental', 'Caries', 'Ortodoncia', 'Blanqueamiento'],
  },
  {
    id: 'nutricion',
    nombre: 'Nutrición',
    icono: 'Apple',
    descripcion: 'Planes de alimentación personalizados para tu salud y bienestar.',
    atiende: ['Control de peso', 'Nutrición clínica', 'Planes saludables', 'Diabetes'],
  },
  {
    id: 'psicologia',
    nombre: 'Psicología',
    icono: 'Brain',
    descripcion: 'Acompañamiento profesional para tu salud emocional y mental.',
    atiende: ['Ansiedad', 'Terapia de pareja', 'Manejo del estrés', 'Autoestima'],
  },
]

// Costo referencial de la consulta por especialidad (campaña "Consultas desde S/50").
export const CONSULTA_PRECIO = 50
