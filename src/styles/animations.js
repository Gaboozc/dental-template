// Variantes de Framer Motion — estilo suave y profesional para clínica dental

// Entrada desde abajo con fade — secciones y cards
export const fadeInUp = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.25, 0.1, 0.25, 1] } },
}

// Solo fade — para fondos y overlays
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5 } },
}

// Entrada desde izquierda
export const fadeInLeft = {
  hidden: { opacity: 0, x: -40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

// Entrada desde derecha
export const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
}

// Escala suave — para cards y avatares del equipo
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.45, ease: "easeOut" } },
}

// Stagger estándar para grids de cards
export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
}

// Stagger lento para secciones con pocos elementos
export const staggerSlow = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
}

// Hero — entrada limpia y confiable
export const heroTitle = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

export const heroSubtitle = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut", delay: 0.2 } },
}

export const heroCTA = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut", delay: 0.38 } },
}

// Transición de página suave
export const pageTransition = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.38, ease: "easeOut" } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.22, ease: "easeIn" } },
}

// Viewport estándar para whileInView
export const viewportOnce = { once: true, margin: "-70px" }

// Hover en cards — elevación suave
export const cardHover = {
  y: -5,
  boxShadow: "0 12px 40px rgba(26,58,92,0.14)",
  transition: { duration: 0.22 },
}

// Hover en botones
export const buttonHover = { scale: 1.03, transition: { duration: 0.15 } }

// Pulso del botón de WhatsApp
export const pulseWA = {
  animate: {
    scale: [1, 1.07, 1],
    transition: { duration: 2.5, repeat: Infinity, ease: "easeInOut" },
  },
}
