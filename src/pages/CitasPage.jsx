// Página de citas — proceso de agendamiento por WhatsApp con datos de contacto
import { motion } from "framer-motion"
import { MapPin, Phone, Mail, Clock, MessageCircle, CheckCircle } from "lucide-react"
import { content } from "../data/content"
import { pageTransition, fadeInLeft, fadeInRight, staggerContainer, fadeInUp, viewportOnce } from "../styles/animations"

const CitasPage = () => {
  // URL de WhatsApp con mensaje de cita predefinido
  const waUrl = `https://wa.me/${content.business.whatsapp}?text=${encodeURIComponent(
    content.appointment.whatsappMessage
  )}`

  return (
    <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>

      {/* Banner de página con highlight de consulta gratis */}
      <div className="pt-28 pb-14 text-center gradient-hero relative overflow-hidden">
        <div className="absolute inset-0 pattern-cross opacity-10" />
        <div className="relative z-10">
          {/* Badge de consulta gratis */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-4"
            style={{ background: "rgba(46,184,160,0.2)", border: "1px solid rgba(46,184,160,0.35)" }}
          >
            <span className="text-sm font-bold" style={{ color: "#4ecdb8" }}>
              {content.appointment.highlight}
            </span>
          </div>
          <h1 className="font-display font-extrabold text-white"
            style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            {content.appointment.headline}
          </h1>
          <p className="text-base mt-3 max-w-lg mx-auto" style={{ color: "rgba(255,255,255,0.6)" }}>
            {content.appointment.subheadline}
          </p>
        </div>
      </div>

      {/* Sección principal */}
      <section className="py-16 md:py-24" style={{ background: "#f8faff" }}>
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* Columna izquierda — proceso de agendamiento */}
            <motion.div initial="hidden" animate="visible" variants={fadeInLeft}>

              <h2 className="font-display font-extrabold text-2xl mb-2"
                style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                ¿Cómo agendar tu cita?
              </h2>
              <p className="text-sm mb-8" style={{ color: "#6b7f96" }}>
                Proceso simple en 3 pasos. Sin formularios, sin esperas.
              </p>

              {/* Pasos del proceso */}
              <div className="space-y-6 mb-10">
                {[
                  {
                    step: "01",
                    title: "Escríbenos por WhatsApp",
                    desc: "Haz clic en el botón verde y envíanos un mensaje. Te responderemos en menos de 15 minutos.",
                  },
                  {
                    step: "02",
                    title: "Cuéntanos qué necesitas",
                    desc: "Dinos qué servicio te interesa, qué día y horario prefieres. Si tienes urgencia, indícalo.",
                  },
                  {
                    step: "03",
                    title: "Confirma tu cita",
                    desc: "Te enviamos confirmación con la fecha, hora y nombre del doctor que te atenderá.",
                  },
                ].map((item) => (
                  <div key={item.step} className="flex gap-4">
                    {/* Número de paso */}
                    <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 font-bold text-sm text-white"
                      style={{ background: "#2eb8a0" }}
                    >
                      {item.step}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm mb-1"
                        style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                      >
                        {item.title}
                      </h4>
                      <p className="text-sm leading-relaxed" style={{ color: "#6b7f96" }}>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Botón principal de WhatsApp */}
              <motion.a
                href={waUrl} target="_blank" rel="noopener noreferrer"
                className="flex items-center justify-center gap-3 w-full py-4 rounded-full text-sm font-bold text-white transition-all duration-200"
                style={{ background: "#25D366" }}
                whileHover={{ scale: 1.02, boxShadow: "0 8px 28px rgba(37,211,102,0.35)" }}
                whileTap={{ scale: 0.97 }}
              >
                <MessageCircle size={18} />
                {content.appointment.cta}
              </motion.a>

              <p className="text-center text-xs mt-3" style={{ color: "#aab4c0" }}>
                {content.appointment.note}
              </p>

              {/* Checkmarks de beneficios */}
              <div className="mt-8 space-y-2">
                {[
                  "Primera consulta de diagnóstico sin costo",
                  "Sin tiempo de espera con cita previa",
                  "Planes de pago disponibles",
                ].map((b, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <CheckCircle size={14} style={{ color: "#2eb8a0" }} />
                    <span className="text-sm" style={{ color: "#4a5f75" }}>{b}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Columna derecha — datos de contacto y horarios */}
            <motion.div initial="hidden" animate="visible" variants={fadeInRight} className="space-y-5">

              {/* Card de contacto */}
              <div className="p-7 rounded-2xl"
                style={{ background: "#ffffff", boxShadow: "0 4px 24px rgba(26,58,92,0.08)" }}
              >
                <h3 className="font-display font-bold text-lg mb-5"
                  style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Encuéntranos
                </h3>
                <div className="space-y-4">
                  {[
                    { icon: MapPin, label: "Dirección", value: `${content.business.address}, ${content.business.city}` },
                    { icon: Phone, label: "Teléfono", value: content.business.phone },
                    { icon: Mail, label: "Correo", value: content.business.email },
                  ].map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                        style={{ background: "rgba(46,184,160,0.1)" }}
                      >
                        <Icon size={14} style={{ color: "#2eb8a0" }} />
                      </div>
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-wider mb-0.5" style={{ color: "#aab4c0" }}>
                          {label}
                        </p>
                        <p className="text-sm" style={{ color: "#4a5f75" }}>{value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card de horarios */}
              <div className="p-7 rounded-2xl"
                style={{ background: "#ffffff", boxShadow: "0 4px 24px rgba(26,58,92,0.08)" }}
              >
                <h3 className="font-display font-bold text-lg mb-5"
                  style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  Horarios de Atención
                </h3>
                <div className="space-y-3">
                  {[
                    { day: "Lunes — Viernes", hrs: content.business.hours.weekdays.split(": ")[1] || content.business.hours.weekdays },
                    { day: "Sábado", hrs: content.business.hours.saturday.split(": ")[1] || content.business.hours.saturday },
                    { day: "Domingo", hrs: content.business.hours.sunday },
                  ].map(({ day, hrs }) => (
                    <div key={day} className="flex items-center justify-between py-2.5"
                      style={{ borderBottom: "1px solid rgba(26,58,92,0.05)" }}
                    >
                      <div className="flex items-center gap-2">
                        <Clock size={12} style={{ color: "#2eb8a0" }} />
                        <span className="text-sm" style={{ color: "#4a5f75" }}>{day}</span>
                      </div>
                      <span className="text-sm font-semibold" style={{ color: "#1a3a5c" }}>{hrs}</span>
                    </div>
                  ))}
                </div>
              </div>

            </motion.div>
          </div>
        </div>
      </section>

    </motion.div>
  )
}

export default CitasPage
