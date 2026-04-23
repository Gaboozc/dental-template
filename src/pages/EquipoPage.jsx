// Página del equipo médico — perfiles completos de los doctores
import { motion } from "framer-motion"
import { BadgeCheck, GraduationCap } from "lucide-react"
import { AppointmentCTA } from "../components/sections/TestimonialsAndCTA"
import { content } from "../data/content"
import { pageTransition, staggerContainer, scaleIn, viewportOnce } from "../styles/animations"

const EquipoPage = () => (
  <motion.div initial="initial" animate="animate" exit="exit" variants={pageTransition}>

    {/* Banner de página */}
    <div className="pt-28 pb-14 text-center" style={{ background: "#f0f4fb" }}>
      <span className="text-xs font-bold tracking-widest uppercase block mb-2" style={{ color: "#2eb8a0" }}>
        Profesionales certificados
      </span>
      <h1 className="font-display font-extrabold"
        style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
      >
        {content.team.sectionTitle}
      </h1>
      <p className="text-base mt-3 max-w-xl mx-auto" style={{ color: "#6b7f96" }}>
        {content.team.sectionSubtitle}
      </p>
      <div className="w-12 h-1 rounded-full mx-auto mt-5" style={{ background: "#2eb8a0" }} />
    </div>

    {/* Grid completo del equipo */}
    <section className="py-16 md:py-24" style={{ background: "#f8faff" }}>
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          initial="hidden" animate="visible" variants={staggerContainer}
        >
          {content.team.members.map((member) => (
            <motion.div key={member.id} variants={scaleIn}
              className="rounded-2xl overflow-hidden"
              style={{ background: "#ffffff", boxShadow: "0 4px 24px rgba(26,58,92,0.08)" }}
            >
              {/* Foto del doctor — más grande en la página de equipo */}
              <div className="relative h-56 overflow-hidden">
                <img src={member.photo} alt={member.name}
                  className="w-full h-full object-cover object-top"
                />
                {/* Overlay con gradiente hacia abajo */}
                <div className="absolute inset-0"
                  style={{ background: "linear-gradient(to bottom, transparent 50%, rgba(15,45,79,0.7))" }}
                />
                {/* Badge de verificado en foto */}
                <div className="absolute bottom-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full"
                  style={{ background: "#2eb8a0" }}
                >
                  <BadgeCheck size={12} color="white" />
                  <span className="text-[10px] font-bold text-white">Certificado</span>
                </div>
              </div>

              {/* Información del doctor */}
              <div className="p-6">
                <h3 className="font-display font-bold text-lg mb-0.5"
                  style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {member.name}
                </h3>
                <p className="text-xs font-bold tracking-wider uppercase mb-3" style={{ color: "#2eb8a0" }}>
                  {member.specialty}
                </p>
                <p className="text-sm leading-relaxed mb-5" style={{ color: "#6b7f96" }}>
                  {member.bio}
                </p>

                {/* Credenciales */}
                <div className="space-y-2 pt-4" style={{ borderTop: "1px solid rgba(26,58,92,0.06)" }}>
                  {member.credentials.map((cred, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <GraduationCap size={12} style={{ color: "#2eb8a0" }} />
                      <span className="text-xs" style={{ color: "#8a9bb0" }}>{cred}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>

    <AppointmentCTA />
  </motion.div>
)

export default EquipoPage
