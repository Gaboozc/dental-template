// Sección del equipo médico — fotos circulares con credenciales
import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { ArrowRight, BadgeCheck } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, scaleIn, viewportOnce } from "../../styles/animations"

const Team = () => (
  <section className="py-24 md:py-28" style={{ background: "#f8faff" }}>
    <div className="max-w-5xl mx-auto px-4 md:px-8">
      <SectionHeader title={content.team.sectionTitle} subtitle={content.team.sectionSubtitle} />

      {/* Grid de cards del equipo */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
      >
        {content.team.members.map((member) => (
          <motion.div key={member.id} variants={scaleIn}
            className="text-center p-8 rounded-2xl"
            style={{ background: "#ffffff", boxShadow: "0 4px 24px rgba(26,58,92,0.08)" }}
          >
            {/* Foto circular con borde menta */}
            <div className="relative inline-block mb-5">
              <img src={member.photo} alt={member.name}
                className="w-24 h-24 rounded-full object-cover mx-auto"
                style={{ border: "3px solid #2eb8a0" }}
              />
              {/* Ícono de verificado */}
              <div className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: "#2eb8a0" }}
              >
                <BadgeCheck size={14} color="white" />
              </div>
            </div>

            {/* Nombre del doctor */}
            <h3 className="font-display font-bold text-lg mb-1"
              style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              {member.name}
            </h3>
            {/* Especialidad */}
            <p className="text-xs font-semibold tracking-wider uppercase mb-3" style={{ color: "#2eb8a0" }}>
              {member.specialty}
            </p>
            {/* Bio */}
            <p className="text-sm leading-relaxed mb-4" style={{ color: "#6b7f96" }}>{member.bio}</p>

            {/* Credenciales */}
            <div className="space-y-1.5 pt-4" style={{ borderTop: "1px solid rgba(26,58,92,0.06)" }}>
              {member.credentials.map((c, i) => (
                <p key={i} className="text-xs" style={{ color: "#aab4c0" }}>{c}</p>
              ))}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Link al equipo completo */}
      <motion.div className="text-center mt-10" initial="hidden" whileInView="visible" viewport={viewportOnce}
        variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
      >
        <Link to="/equipo" className="inline-flex items-center gap-2 text-sm font-bold"
          style={{ color: "#2eb8a0" }}
          onMouseEnter={e => e.currentTarget.style.color = "#22967f"}
          onMouseLeave={e => e.currentTarget.style.color = "#2eb8a0"}
        >
          Conocer al equipo completo <ArrowRight size={14} />
        </Link>
      </motion.div>
    </div>
  </section>
)

export default Team
