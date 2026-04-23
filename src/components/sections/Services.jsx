// Sección de servicios dentales — grid de cards con ícono de color y precio
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Sparkles, Zap, Shield, Activity, Layers, Smile, Clock, ArrowRight } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, scaleIn, fadeInUp, cardHover, viewportOnce } from "../../styles/animations"

// Mapa de íconos disponibles para servicios
const icons = { sparkles: Sparkles, zap: Zap, shield: Shield, activity: Activity, layers: Layers, smile: Smile }

const Services = () => {
  // Mostrar los primeros 4 en la home
  const preview = content.services.items.slice(0, 4)

  return (
    <section className="py-24 md:py-32" style={{ background: "#f8faff" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">

        <SectionHeader title={content.services.sectionTitle} subtitle={content.services.sectionSubtitle} />

        {/* Grid de cards de servicios */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10"
          initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
        >
          {preview.map((service) => {
            const Icon = icons[service.icon] || Smile
            return (
              <motion.div
                key={service.id}
                variants={scaleIn}
                whileHover={cardHover}
                className="relative p-6 rounded-2xl group cursor-default"
                style={{
                  background: "#ffffff",
                  boxShadow: "0 4px 24px rgba(26,58,92,0.07)",
                  border: service.popular ? `2px solid ${service.color}` : "1px solid rgba(26,58,92,0.06)",
                }}
              >
                {/* Badge popular */}
                {service.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold text-white whitespace-nowrap"
                    style={{ background: service.color }}
                  >
                    ✦ Más solicitado
                  </span>
                )}

                {/* Ícono con fondo de color */}
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${service.color}15` }}
                >
                  <Icon size={20} style={{ color: service.color }} />
                </div>

                {/* Título del servicio */}
                <h3 className="font-display font-bold text-base mb-2"
                  style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {service.title}
                </h3>

                {/* Descripción */}
                <p className="text-xs leading-relaxed mb-4" style={{ color: "#6b7f96" }}>
                  {service.description}
                </p>

                {/* Duración y precio */}
                <div className="flex items-center justify-between pt-4"
                  style={{ borderTop: "1px solid rgba(26,58,92,0.06)" }}
                >
                  <div className="flex items-center gap-1">
                    <Clock size={11} style={{ color: "#aab4c0" }} />
                    <span className="text-[11px]" style={{ color: "#aab4c0" }}>{service.duration}</span>
                  </div>
                  <span className="text-sm font-bold" style={{ color: service.color }}>
                    {service.price}
                  </span>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Link a servicios completos */}
        <motion.div className="text-center" initial="hidden" whileInView="visible" viewport={viewportOnce} variants={fadeInUp}>
          <Link to="/servicios"
            className="inline-flex items-center gap-2 text-sm font-bold transition-colors duration-200"
            style={{ color: "#2eb8a0" }}
            onMouseEnter={e => e.currentTarget.style.color = "#22967f"}
            onMouseLeave={e => e.currentTarget.style.color = "#2eb8a0"}
          >
            Ver todos los servicios <ArrowRight size={14} />
          </Link>
        </motion.div>

      </div>
    </section>
  )
}

export default Services
