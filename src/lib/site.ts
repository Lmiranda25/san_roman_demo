// Configuración central del sitio. Cambia aquí los datos de contacto reales.
export const SITE = {
  name: 'San Román',
  fullName: 'Centro Médico San Román',
  tagline: 'Tu bienestar es lo primero',
  description:
    'Centro médico en Trujillo. Atención integral por especialidades y laboratorio clínico, enfocada en el bienestar de cada paciente.',
  // Teléfono en formato internacional sin signos para los enlaces wa.me
  whatsapp: '51922042082',
  phoneDisplay: '+51 922 042 082',
  email: 'contacto@sanromantrujillo.com',
  address: 'Calle Estados Unidos 288, Urb. El Recreo, Trujillo, La Libertad',
  hours: 'Lun a Sáb: 8:00 a.m. – 8:00 p.m.',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=Centro+Medico+San+Roman',
    instagram: 'https://www.instagram.com/sanromantrujillooficial',
    tiktok: 'https://tiktok.com',
  },
}

// Construye un enlace de WhatsApp con mensaje pre-llenado.
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`
}

// Helper para rutas de assets respetando el base de Vite (GitHub Pages).
export function asset(path: string): string {
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${path.replace(/^\//, '')}`
}
