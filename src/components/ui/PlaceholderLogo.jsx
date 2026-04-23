// Logo placeholder con ícono de diente estilizado para clínica dental
import { motion } from "framer-motion"

const PlaceholderLogo = ({ className = "", size = "md", dark = false }) => {
  // Tamaños disponibles
  const sizes = {
    sm: { text: "text-base", sub: "text-[9px]", icon: 28 },
    md: { text: "text-lg",   sub: "text-[10px]", icon: 34 },
    lg: { text: "text-xl",   sub: "text-[11px]", icon: 40 },
  }
  const s = sizes[size] || sizes.md

  // Colores según modo claro u oscuro
  const textColor  = dark ? "#ffffff" : "#1a3a5c"
  const accentColor = "#2eb8a0"

  return (
    // Contenedor con hover sutil
    <motion.div
      className={`inline-flex items-center gap-2.5 cursor-default select-none ${className}`}
      whileHover={{ opacity: 0.85 }}
      transition={{ duration: 0.2 }}
    >
      {/* Ícono SVG de diente estilizado */}
      <svg width={s.icon} height={s.icon} viewBox="0 0 40 40" fill="none">
        {/* Círculo de fondo con color menta */}
        <circle cx="20" cy="20" r="19" fill={accentColor} opacity="0.12" stroke={accentColor} strokeWidth="1.5" />
        {/* Forma de diente simplificada */}
        <path
          d="M13 14c0-3.3 2.7-6 6-6h2c3.3 0 6 2.7 6 6 0 2-1 3.8-1 5.5V26a2 2 0 01-4 0v-3h-4v3a2 2 0 01-4 0v-6.5c0-1.7-1-3.5-1-5.5z"
          fill={accentColor}
          opacity="0.9"
        />
        {/* Brillo del diente — reflejo */}
        <path d="M17 12.5c0 0 1-1.5 3-1.5" stroke="white" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      </svg>

      {/* Texto del placeholder */}
      <div className="flex flex-col leading-none">
        <span
          className={`${s.text} font-display font-bold tracking-tight`}
          style={{ color: textColor, fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          Tu Logo
        </span>
        <span
          className={`${s.sub} tracking-[0.15em] uppercase font-medium`}
          style={{ color: accentColor }}
        >
          clínica dental
        </span>
      </div>
    </motion.div>
  )
}

export default PlaceholderLogo
