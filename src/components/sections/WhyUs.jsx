// Sección "Por qué elegirnos" — 4 pilares de diferenciación
import { motion } from "framer-motion"
import { Cpu, Heart, Clock, CreditCard } from "lucide-react"
import SectionHeader from "../ui/SectionHeader"
import { content } from "../../data/content"
import { staggerContainer, fadeInUp, viewportOnce } from "../../styles/animations"

const iconMap = { cpu: Cpu, heart: Heart, clock: Clock, "credit-card": CreditCard }

const WhyUs = () => (
  <section className="py-24 md:py-28" style={{ background: "#f0f4fb" }}>
    <div className="max-w-6xl mx-auto px-4 md:px-8">
      <SectionHeader title={content.whyUs.sectionTitle} subtitle={content.whyUs.sectionSubtitle} />

      {/* Grid de 4 pilares */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        initial="hidden" whileInView="visible" viewport={viewportOnce} variants={staggerContainer}
      >
        {content.whyUs.items.map((item, i) => {
          const Icon = iconMap[item.icon] || Heart
          return (
            <motion.div key={item.id} variants={fadeInUp}
              className="p-6 rounded-2xl text-center group"
              style={{ background: "#ffffff", boxShadow: "0 2px 16px rgba(26,58,92,0.06)" }}
            >
              {/* Ícono con fondo menta claro */}
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(46,184,160,0.1)" }}
              >
                <Icon size={24} style={{ color: "#2eb8a0" }} />
              </div>
              <h3 className="font-display font-bold text-base mb-2"
                style={{ color: "#1a3a5c", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#6b7f96" }}>
                {item.description}
              </p>
            </motion.div>
          )
        })}
      </motion.div>
    </div>
  </section>
)

export default WhyUs
