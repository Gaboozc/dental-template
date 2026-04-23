// Encabezado de sección reutilizable — estilo clínico limpio
import { motion } from "framer-motion"
import { fadeInUp, viewportOnce } from "../../styles/animations"

const SectionHeader = ({ title, subtitle, align = "center", light = false, className = "" }) => {
  return (
    // Contenedor del encabezado con animación de entrada
    <motion.div
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"} ${className}`}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeInUp}
    >
      {/* Pastilla de acento superior */}
      <div className={`inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full ${align === "center" ? "" : ""}`}
        style={{ background: "rgba(46,184,160,0.1)", border: "1px solid rgba(46,184,160,0.2)" }}
      >
        <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#2eb8a0" }} />
        <span className="text-xs font-semibold tracking-wider uppercase" style={{ color: "#22967f" }}>
          AlphaDev Studios
        </span>
      </div>

      {/* Título principal */}
      <h2
        className="font-display font-bold leading-tight mb-4"
        style={{
          fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
          color: light ? "#ffffff" : "#1a3a5c",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}
      >
        {title}
      </h2>

      {/* Línea decorativa menta */}
      <div
        className={`h-1 w-12 rounded-full mb-5 ${align === "center" ? "mx-auto" : ""}`}
        style={{ background: "linear-gradient(90deg, #2eb8a0, #4ecdb8)" }}
      />

      {/* Subtítulo opcional */}
      {subtitle && (
        <p
          className="text-base md:text-lg max-w-2xl leading-relaxed"
          style={{
            color: light ? "rgba(255,255,255,0.75)" : "#6b7f96",
            margin: align === "center" ? "0 auto" : undefined,
          }}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeader
