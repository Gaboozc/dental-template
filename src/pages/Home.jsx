// Página de inicio — ensambla todas las secciones del sitio dental
import { motion } from "framer-motion"
import { pageTransition } from "../styles/animations"
import Hero from "../components/sections/Hero"
import Services from "../components/sections/Services"
import WhyUs from "../components/sections/WhyUs"
import Team from "../components/sections/Team"
import { Testimonials, AppointmentCTA } from "../components/sections/TestimonialsAndCTA"

const Home = () => (
  // Contenedor de página con transición de entrada suave
  <motion.main initial="initial" animate="animate" exit="exit" variants={pageTransition}>
    {/* Hero — primera impresión con imagen y stats flotantes */}
    <Hero />
    {/* Servicios principales — 4 cards con precios */}
    <Services />
    {/* Por qué elegirnos — 4 pilares de diferenciación */}
    <WhyUs />
    {/* Equipo médico — fotos circulares con credenciales */}
    <Team />
    {/* Testimonios de pacientes satisfechos */}
    <Testimonials />
    {/* CTA final de agendar cita con consulta gratis */}
    <AppointmentCTA />
  </motion.main>
)

export default Home
