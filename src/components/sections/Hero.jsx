// Hero de la clínica dental — fondo azul marino con imagen lateral
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ShieldCheck, Award, Users } from "lucide-react"
import { content } from "../../data/content"
import { heroTitle, heroSubtitle, heroCTA, fadeIn, staggerSlow } from "../../styles/animations"

// Mapa de íconos de confianza
const TrustIcons = { "shield-check": ShieldCheck, "award": Award, "users": Users }

const Hero = () => {
  return (
    // Sección hero con fondo azul marino y grid de dos columnas
    <section className="relative min-h-screen flex items-center overflow-hidden gradient-hero">

      {/* Patrón de puntos decorativo en el fondo */}
      <div
        className="absolute inset-0 opacity-10 pattern-cross"
        style={{ background: "transparent" }}
      />

      {/* Círculo decorativo grande en la derecha */}
      <div
        className="absolute -right-32 top-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full hidden lg:block"
        style={{ background: "rgba(46,184,160,0.06)", border: "1px solid rgba(46,184,160,0.1)" }}
      />
      <div
        className="absolute -right-16 top-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full hidden lg:block"
        style={{ background: "rgba(46,184,160,0.08)", border: "1px solid rgba(46,184,160,0.12)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 md:px-8 w-full py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          {/* Columna izquierda — texto y CTAs */}
          <motion.div initial="hidden" animate="visible" variants={staggerSlow}>

            {/* Badge de presentación */}
            <motion.div variants={fadeIn} className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
              style={{ background: "rgba(46,184,160,0.15)", border: "1px solid rgba(46,184,160,0.3)" }}
            >
              <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#2eb8a0" }} />
              <span className="text-xs font-semibold tracking-wider" style={{ color: "#4ecdb8" }}>
                {content.hero.badge}
              </span>
            </motion.div>

            {/* Título principal */}
            <motion.h1
              variants={heroTitle}
              className="font-display font-extrabold leading-tight mb-5"
              style={{
                fontSize: "clamp(2.5rem, 6vw, 4.2rem)",
                color: "#ffffff",
                whiteSpace: "pre-line",
                fontFamily: "'Plus Jakarta Sans', sans-serif",
              }}
            >
              {content.hero.headline}
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              variants={heroSubtitle}
              className="text-base md:text-lg leading-relaxed mb-8 max-w-lg"
              style={{ color: "rgba(255,255,255,0.65)", fontWeight: 300 }}
            >
              {content.hero.subheadline}
            </motion.p>

            {/* Botones CTA */}
            <motion.div variants={heroCTA} className="flex flex-col sm:flex-row gap-3 mb-10">
              {/* CTA primario — menta sólido */}
              <Link to="/citas"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-bold text-white transition-all duration-200"
                style={{ background: "#2eb8a0" }}
                onMouseEnter={e => e.currentTarget.style.background = "#22967f"}
                onMouseLeave={e => e.currentTarget.style.background = "#2eb8a0"}
              >
                {content.hero.cta.primary}
              </Link>
              {/* CTA secundario — contorno blanco */}
              <Link to="/servicios"
                className="inline-flex items-center justify-center px-8 py-4 rounded-full text-sm font-bold transition-all duration-200"
                style={{ border: "2px solid rgba(255,255,255,0.25)", color: "#ffffff" }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "#2eb8a0"; e.currentTarget.style.color = "#4ecdb8" }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)"; e.currentTarget.style.color = "#ffffff" }}
              >
                {content.hero.cta.secondary}
              </Link>
            </motion.div>

            {/* Badges de confianza */}
            <motion.div variants={heroCTA} className="flex flex-wrap gap-3">
              {content.hero.trustBadges.map((badge, i) => {
                const Icon = TrustIcons[badge.icon] || ShieldCheck
                return (
                  <div key={i} className="flex items-center gap-2 px-3 py-2 rounded-lg"
                    style={{ background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.1)" }}
                  >
                    <Icon size={14} style={{ color: "#2eb8a0" }} />
                    <span className="text-xs font-medium" style={{ color: "rgba(255,255,255,0.75)" }}>
                      {badge.label}
                    </span>
                  </div>
                )
              })}
            </motion.div>

          </motion.div>

          {/* Columna derecha — imagen con marcos decorativos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="relative hidden lg:block"
          >
            {/* Marco exterior decorativo */}
            <div className="absolute -inset-4 rounded-3xl" style={{ border: "1px solid rgba(46,184,160,0.15)" }} />

            {/* Imagen principal del hero */}
            <div className="relative rounded-2xl overflow-hidden" style={{ height: "500px" }}>
              <img
                src={content.hero.backgroundImage}
                alt="Clínica dental moderna"
                className="w-full h-full object-cover"
              />
              {/* Overlay suave en la imagen */}
              <div className="absolute inset-0" style={{ background: "linear-gradient(to bottom, transparent 60%, rgba(15,45,79,0.6))" }} />
            </div>

            {/* Card de stat flotante — esquina inferior izquierda */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="absolute -bottom-5 -left-5 px-5 py-4 rounded-2xl"
              style={{ background: "#ffffff", boxShadow: "0 8px 32px rgba(26,58,92,0.2)" }}
            >
              <div className="font-display font-extrabold text-2xl" style={{ color: "#1a3a5c" }}>
                {content.hero.stats[0].value}
              </div>
              <div className="text-xs font-medium" style={{ color: "#6b7f96" }}>
                {content.hero.stats[0].label}
              </div>
            </motion.div>

            {/* Card de stat flotante — esquina superior derecha */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              className="absolute -top-5 -right-5 px-5 py-4 rounded-2xl"
              style={{ background: "#2eb8a0", boxShadow: "0 8px 32px rgba(46,184,160,0.35)" }}
            >
              <div className="font-display font-extrabold text-2xl text-white">{content.hero.stats[2].value}</div>
              <div className="text-xs font-medium text-white opacity-80">{content.hero.stats[2].label}</div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
