import { motion } from 'framer-motion'

interface LogoProps {
  className?: string
  /** 'color' usa azul+teal (sobre fondo claro). 'white' es monocromo blanco. */
  variant?: 'color' | 'white'
  animated?: boolean
  /** Si es true, muestra solo el isotipo "SR" (sin la palabra). */
  iconOnly?: boolean
}

/**
 * Logo Centro Médico San Román recreado en SVG vectorial a partir del logo
 * original: monograma "SR" entrelazado (S azul + R teal) con la bajada
 * "SAN ROMÁN · CENTRO MÉDICO".
 */
export default function Logo({
  className = '',
  variant = 'color',
  animated = true,
  iconOnly = false,
}: LogoProps) {
  const azul = variant === 'white' ? '#ffffff' : '#1B5E8C'
  const teal = variant === 'white' ? '#ffffff' : '#2E8C99'

  const Mono = animated ? motion.g : 'g'
  const monoProps = animated
    ? {
        initial: { y: -1 },
        animate: { y: [-1, 1.5, -1] },
        transition: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' as const },
      }
    : {}

  // viewBox: monograma a la izquierda, texto a la derecha.
  const viewBox = iconOnly ? '0 0 84 96' : '0 0 300 96'

  return (
    <svg
      viewBox={viewBox}
      className={className}
      role="img"
      aria-label="Centro Médico San Román"
      fill="none"
    >
      {/* Monograma SR entrelazado */}
      <Mono {...(monoProps as object)}>
        {/* R en teal (trazo de fondo, más grande) */}
        <text
          x="14"
          y="70"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="82"
          fill={teal}
          opacity={0.95}
        >
          R
        </text>
        {/* S en azul, superpuesta a la izquierda para el efecto entrelazado */}
        <text
          x="2"
          y="64"
          fontFamily="Georgia, 'Times New Roman', serif"
          fontWeight="700"
          fontSize="64"
          fill={azul}
        >
          S
        </text>
      </Mono>

      {!iconOnly && (
        <>
          {/* "SAN ROMÁN" */}
          <text
            x="100"
            y="46"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="700"
            fontSize="34"
            letterSpacing="2"
            fill={azul}
          >
            SAN ROMÁN
          </text>
          {/* bajada "CENTRO MÉDICO" */}
          <text
            x="101"
            y="72"
            fontFamily="Poppins, sans-serif"
            fontWeight="600"
            fontSize="15"
            letterSpacing="5"
            fill={teal}
          >
            CENTRO MÉDICO
          </text>
        </>
      )}
    </svg>
  )
}
