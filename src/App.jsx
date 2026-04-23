// Componente raíz — configura router, layout y transiciones de página
import { Routes, Route, useLocation } from "react-router-dom"
import { AnimatePresence } from "framer-motion"
import Navbar from "./components/layout/Navbar"
import Footer from "./components/layout/Footer"
import WhatsAppButton from "./components/layout/WhatsAppButton"
import Home from "./pages/Home"
import ServiciosPage from "./pages/ServiciosPage"
import EquipoPage from "./pages/EquipoPage"
import CitasPage from "./pages/CitasPage"

const App = () => {
  // Necesario para que AnimatePresence detecte cambios de ruta
  const location = useLocation()

  return (
    // Fondo base blanco nube para todo el sitio
    <div className="min-h-screen" style={{ background: "#f8faff" }}>

      {/* Barra de navegación fija */}
      <Navbar />

      {/* Transiciones animadas entre páginas */}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"          element={<Home />} />
          <Route path="/servicios" element={<ServiciosPage />} />
          <Route path="/equipo"    element={<EquipoPage />} />
          <Route path="/citas"     element={<CitasPage />} />
        </Routes>
      </AnimatePresence>

      {/* Footer en todas las páginas */}
      <Footer />

      {/* Botón flotante de WhatsApp siempre visible */}
      <WhatsAppButton />

    </div>
  )
}

export default App
