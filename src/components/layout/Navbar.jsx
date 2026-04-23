// Navbar dental — blanca con sombra al hacer scroll, tono azul marino
import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, Phone } from "lucide-react"
import PlaceholderLogo from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

const Navbar = () => {
  // Controlar sombra al hacer scroll
  const [scrolled, setScrolled] = useState(false)
  // Controlar apertura del menú móvil
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  // Listener de scroll para agregar sombra al navbar
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Cerrar menú al navegar
  useEffect(() => { setMenuOpen(false) }, [location.pathname])

  return (
    <>
      {/* Navbar principal fija */}
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: "#ffffff",
          boxShadow: scrolled ? "0 2px 20px rgba(26,58,92,0.1)" : "none",
          borderBottom: scrolled ? "1px solid rgba(26,58,92,0.06)" : "1px solid transparent",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 md:px-8">
          <div className="flex items-center justify-between h-16 md:h-18">

            {/* Logo */}
            <Link to="/">
              <PlaceholderLogo size="sm" />
            </Link>

            {/* Links de navegación — desktop */}
            <div className="hidden md:flex items-center gap-7">
              {content.nav.links.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="text-sm font-semibold transition-colors duration-200 relative"
                  style={{
                    color: location.pathname === link.href ? "#2eb8a0" : "#4a5f75",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {link.label}
                  {/* Subrayado activo animado */}
                  {location.pathname === link.href && (
                    <motion.span
                      layoutId="activeNavDental"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full"
                      style={{ background: "#2eb8a0" }}
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* Acciones del lado derecho — desktop */}
            <div className="hidden md:flex items-center gap-3">
              {/* Teléfono rápido */}
              <a
                href={`tel:${content.business.phone}`}
                className="flex items-center gap-1.5 text-sm font-medium"
                style={{ color: "#6b7f96" }}
              >
                <Phone size={14} />
                {content.business.phone}
              </a>
              {/* Botón de agendar */}
              <Link
                to="/citas"
                className="px-5 py-2.5 rounded-full text-sm font-bold text-white transition-all duration-200"
                style={{ background: "#2eb8a0" }}
                onMouseEnter={e => e.currentTarget.style.background = "#22967f"}
                onMouseLeave={e => e.currentTarget.style.background = "#2eb8a0"}
              >
                {content.nav.ctaText}
              </Link>
            </div>

            {/* Botón hamburguesa — móvil */}
            <button
              className="md:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Abrir menú"
              style={{ color: "#1a3a5c" }}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Menú móvil deslizante */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-center items-center gap-7"
            style={{ background: "#ffffff" }}
          >
            {content.nav.links.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <Link
                  to={link.href}
                  className="text-2xl font-bold"
                  style={{
                    color: location.pathname === link.href ? "#2eb8a0" : "#1a3a5c",
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                  }}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.28 }}>
              <Link
                to="/citas"
                className="px-8 py-3 rounded-full text-white font-bold text-sm"
                style={{ background: "#2eb8a0" }}
              >
                {content.nav.ctaText}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
