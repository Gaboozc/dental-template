// Página de servicios dentales — lista completa con precios y detalles
import { motion } from "framer-motion"
import { Clock, Sparkles, Zap, Shield, Activity, Layers, Smile } from "lucide-react"
import { AppointmentCTA } from "../components/sections/TestimonialsAndCTA"
import { content } from "../data/content"
import { pageTransition, staggerContainer, scaleIn, viewportOnce } from "../styles/animations"

// Mapa de íconos para los servicios
const icons = { sparkles: Sparkles, zap: Zap, shield: Shield, activity: Activity, layers: Layers, smile: Smile }

const ServiciosPage = () => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>

    {/* Banner de página */}
    <div className="pt-28 pb-14 text-center" style={{ background: "#f0f4fb" }}>
      <span className="text-xs font-bold tracking-widest uppercase block mb-2" style={{ color: "#2eb8a0" }}>
        Tratamientos
      </span>
      <h1 className="font-display font-extrabold"
        style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {content.services.sectionTitle}
      </h1>
      <div className="w-12 h-1 rounded-full mx-auto mt-4" style={{ background: "#2eb8a0" }} />
    </div>

    {/* Grid completo de servicios */}
    <section className="py-16 md:py-24" style={{ background: "#f8faff" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial="hidden" animate="visible" variants={staggerContainer}
        >
          {content.services.items.map((service) => {
            const Icon = icons[service.icon] || Smile
            return (
              <motion.div key={service.id} variants={scaleIn}
                className="p-7 rounded-2xl relative"
                style={{
                  background: "#ffffff",
                  boxShadow: "0 4px 24px rgba(26,58,92,0.07)",
                  border: service.popular ? `2px solid ${service.color}` : "1px solid rgba(26,58,92,0.06)",
                }}
              >
                {/* Badge popular */}
                {service.popular && (
                  <span className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-bold text-white"
                    style={{ background: service.color }}
                  >
                    ✦ Más solicitado
                  </span>
                )}

                {/* Encabezado de la card */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${service.color}15` }}
                  >
                    <Icon size={22} style={{ color: service.color }} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-base"
                      style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                    >
                      {service.title}
                    </h3>
                    <div className="flex items-center gap-1 mt-1">
                      <Clock size={11} style={{ color: "#aab4c0" }} />
                      <span className="text-xs" style={{ color: "#aab4c0" }}>{service.duration}</span>
                    </div>
                  </div>
                </div>

                {/* Descripción completa */}
                <p className="text-sm leading-relaxed mb-5" style={{ color: "#6b7f96" }}>
                  {service.description}
                </p>

                {/* Precio y CTA */}
                <div className="flex items-center justify-between pt-4"
                  style={{ borderTop: "1px solid rgba(26,58,92,0.06)" }}
                >
                  <span className="text-lg font-extrabold" style={{ color: service.color }}>
                    {service.price}
                  </span>
                  <a
                    href={`https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(`Hola, me interesa el servicio de ${service.title}. ¿Tienen disponibilidad?`)}`}
                    target="_blank" rel="noopener noreferrer"
                    className="px-4 py-2 rounded-full text-xs font-bold text-white transition-all duration-200"
                    style={{ background: "#2eb8a0" }}
                    onMouseEnter={e => e.currentTarget.style.background = "#22967f"}
                    onMouseLeave={e => e.currentTarget.style.background = "#2eb8a0"}
                  >
                    Agendar
                  </a>
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Nota de precios */}
        <p className="text-center text-xs mt-10" style={{ color: "#aab4c0" }}>
          Los precios son orientativos y pueden variar según el caso. Agenda una consulta de diagnóstico para presupuesto personalizado.
        </p>
      </div>
    </section>

    <AppointmentCTA />
  </motion.div>
)

export default ServiciosPage
