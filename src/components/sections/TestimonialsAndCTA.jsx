// Sección de testimonios de pacientes — cards con tratamiento etiquetado
import { motion } from "framer-motion"
import { Star } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, fadeInUp, viewportOnce } from "../../styles/animations"

export const Testimonials = () => (
  <section className="py-24 md:py-28" style={{ background: "#f0f4fb" }}>
    <div className="max-w-6xl mx-auto px-4 md:px-8">
      <SectionHeader title={content.testimonials.sectionTitle} />

      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
      >
        {content.testimonials.items.map((item) => (
          <motion.div key={item.id} variants={fadeInUp}
            className="p-7 rounded-2xl"
            style={{ background: "#ffffff", boxShadow: "0 4px 24px rgba(26,58,92,0.07)" }}
          >
            {/* Estrellas */}
            <div className="flex gap-0.5 mb-4">
              {Array.from({ length: item.rating }).map((_, i) => (
                <Star key={i} size={13} fill="#f59e0b" style={{ color: "#f59e0b" }} />
              ))}
            </div>

            {/* Texto del testimonio */}
            <p className="text-sm leading-relaxed mb-5" style={{ color: "#4a5f75" }}>
              "{item.text}"
            </p>

            {/* Divisor */}
            <div className="h-px mb-4" style={{ background: "rgba(26,58,92,0.06)" }} />

            {/* Info del paciente */}
            <div className="flex items-center gap-3">
              <img src={item.avatar} alt={item.name}
                className="w-10 h-10 rounded-full object-cover"
                style={{ border: "2px solid #d4f2ed" }}
              />
              <div>
                <div className="text-sm font-bold" style={{ color: "#1a3a5c" }}>{item.name}</div>
                <div className="text-xs" style={{ color: "#aab4c0" }}>{item.role}</div>
              </div>
              {/* Tag de tratamiento */}
              <span className="ml-auto text-[10px] font-semibold px-2.5 py-1 rounded-full"
                style={{ background: "rgba(46,184,160,0.1)", color: "#22967f" }}
              >
                {item.treatment}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

// CTA de agendar cita — fondo azul marino con highlight de consulta gratis
export const AppointmentCTA = () => {
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(
    content.appointment.whatsappMessage
  )}`

  return (
    <section className="py-24 relative overflow-hidden gradient-hero">
      {/* Patrón decorativo */}
      <div className="absolute inset-0 pattern-cross opacity-10" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial="hidden" whileInView="visible" viewport={viewportOnce}
          variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
        >
          {/* Highlight de consulta gratis */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full mb-6"
            style={{ background: "rgba(46,184,160,0.15)", border: "1px solid rgba(46,184,160,0.3)" }}
          >
            <span className="text-sm font-bold" style={{ color: "#4ecdb8" }}>
              {content.appointment.highlight}
            </span>
          </div>

          {/* Titular */}
          <h2 className="font-display font-extrabold mb-4 leading-tight"
            style={{
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              color: "#ffffff",
              fontFamily: "'Plus Jakarta Sans', sans-serif",
            }}
          >
            {content.appointment.headline}
          </h2>

          <p className="text-lg mb-10 leading-relaxed" style={{ color: "rgba(255,255,255,0.6)", fontWeight: 300 }}>
            {content.appointment.subheadline}
          </p>

          {/* Botón de WhatsApp */}
          <motion.a
            href={waUrl} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-4 rounded-full text-sm font-bold text-white transition-all duration-200"
            style={{ background: "#25D366" }}
            whileHover={{ scale: 1.03, boxShadow: "0 8px 32px rgba(37,211,102,0.4)" }}
            whileTap={{ scale: 0.97 }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            {content.appointment.cta}
          </motion.a>

          <p className="mt-4 text-xs" style={{ color: "rgba(255,255,255,0.3)" }}>
            {content.appointment.note}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
