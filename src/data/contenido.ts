import type { Sede, Post, Testimonio } from '@/types'

export const SEDES: Sede[] = [
  {
    id: 'el-recreo',
    nombre: 'Sede El Recreo',
    direccion: 'Calle Estados Unidos 288, Urb. El Recreo',
    ciudad: 'Trujillo, La Libertad',
    telefono: '+51 922 042 082',
    horario: 'Lun–Sáb 8:00 a.m. – 8:00 p.m.',
    mapsQuery: 'Calle Estados Unidos 288 Urb. El Recreo Trujillo Peru',
  },
]

export const TESTIMONIOS: Testimonio[] = [
  {
    nombre: 'María Fernández',
    rol: 'Paciente',
    texto:
      'Me atendí en medicina general y el laboratorio el mismo día. Todo muy ordenado y el personal súper amable.',
    rating: 5,
  },
  {
    nombre: 'Dr. Carlos Rivas',
    rol: 'Médico referente',
    texto:
      'Confío en el Centro Médico San Román para derivar a mis pacientes. Reportes claros y atención puntual.',
    rating: 5,
  },
  {
    nombre: 'Lucía Ramos',
    rol: 'Paciente',
    texto:
      'Llevé a mis hijos a pediatría y nos hicieron el paquete Vida Sana a buen precio. Lo recomiendo en Trujillo.',
    rating: 5,
  },
  {
    nombre: 'Jorge Medina',
    rol: 'Paciente',
    texto:
      'Reservé mi cita por WhatsApp y me atendieron rapidísimo. Excelente trato de principio a fin.',
    rating: 5,
  },
]

export const POSTS: Post[] = [
  {
    slug: 'ayunas-analisis',
    titulo: '¿Por qué algunos análisis requieren ayuno?',
    resumen:
      'Te explicamos qué pruebas necesitan ayuno, por cuánto tiempo y cómo prepararte correctamente.',
    categoria: 'Preparación',
    fecha: '2026-05-28',
    lectura: '4 min',
    imagen: 'img/photos/bloodtest.jpg',
    contenido:
      'El ayuno es importante porque ciertos componentes de la sangre, como la glucosa y los lípidos, se ven afectados por los alimentos que consumimos. Para análisis como glucosa en ayunas y perfil lipídico se recomienda un ayuno de 8 a 12 horas. Durante ese periodo puedes beber agua, pero evita café, jugos, alcohol y cigarrillos. Un ayuno adecuado garantiza resultados precisos y evita repetir la toma de muestra.',
  },
  {
    slug: 'chequeo-anual',
    titulo: 'La importancia del chequeo médico anual',
    resumen:
      'Un chequeo preventivo a tiempo puede detectar enfermedades silenciosas antes de que avancen.',
    categoria: 'Prevención',
    fecha: '2026-05-15',
    lectura: '5 min',
    imagen: 'img/photos/microscope.jpg',
    contenido:
      'Muchas enfermedades como la diabetes, la hipertensión o el colesterol alto no presentan síntomas en sus etapas iniciales. Un chequeo anual con análisis básicos permite detectarlas temprano, cuando son más fáciles de tratar. En San Román recomendamos al menos un hemograma, glucosa, perfil lipídico y examen de orina una vez al año, o con mayor frecuencia según indicación médica.',
  },
  {
    slug: 'salud-en-familia',
    titulo: 'Salud en familia: cuidar a todos en un solo lugar',
    resumen:
      'Contar con especialistas y laboratorio en el mismo centro hace más simple el cuidado de los tuyos.',
    categoria: 'Bienestar',
    fecha: '2026-04-30',
    lectura: '3 min',
    imagen: 'img/photos/samples.jpg',
    contenido:
      'Tener pediatría, ginecología, medicina general y laboratorio bajo un mismo techo facilita el seguimiento de la salud de toda la familia. Permite coordinar consultas y análisis el mismo día, compartir resultados con el médico tratante y mantener un historial ordenado. En el Centro Médico San Román acompañamos a cada paciente con una atención integral, cercana y de calidad.',
  },
]
