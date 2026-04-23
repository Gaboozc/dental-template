// Footer dental — fondo azul marino con texto claro
import { Link } from "react-router-dom"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"
import PlaceholderLogo from "../ui/PlaceholderLogo"
import { content } from "../../data/content"

const Footer = () => {
  return (
    <footer style={{ background: "#0f2d4f", borderTop: "3px solid #2eb8a0" }}>
      <div className="max-w-6xl mx-auto px-4 md:px-8 py-14">

        {/* Grid de 4 columnas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">

          {/* Columna 1 — Logo y descripción */}
          <div className="lg:col-span-1">
            <PlaceholderLogo size="sm" dark className="mb-4" />
            <p className="text-sm leading-relaxed mb-5" style={{ color: "rgba(255,255,255,0.45)" }}>
              {content.business.description}
            </p>
            {/* Redes sociales */}
            <div className="flex gap-3">
              {content.business.social.instagram && (
                <a href={content.business.social.instagram} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#2eb8a0"; e.currentTarget.style.color = "#fff" }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)" }}
                  aria-label="Instagram"
                >
                  <Instagram size={15} />
                </a>
              )}
              {content.business.social.facebook && (
                <a href={content.business.social.facebook} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                  style={{ background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "#2eb8a0"; e.currentTarget.style.color = "#fff" }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "rgba(255,255,255,0.5)" }}
                  aria-label="Facebook"
                >
                  <Facebook size={15} />
                </a>
              )}
            </div>
          </div>

          {/* Columna 2 — Navegación */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5" style={{ color: "#2eb8a0" }}>
              Navegación
            </h4>
            <ul className="space-y-3">
              {content.nav.links.map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm transition-colors duration-200"
                    style={{ color: "rgba(255,255,255,0.45)" }}
                    onMouseEnter={e => e.target.style.color = "#2eb8a0"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.45)"}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 — Horarios */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5" style={{ color: "#2eb8a0" }}>
              Horarios
            </h4>
            <ul className="space-y-3">
              {Object.values(content.business.hours).map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Clock size={13} className="mt-0.5 shrink-0" style={{ color: "#2eb8a0" }} />
                  <span className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4 — Contacto */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase mb-5" style={{ color: "#2eb8a0" }}>
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <MapPin size={13} className="mt-0.5 shrink-0" style={{ color: "#2eb8a0" }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>
                  {content.business.address}<br />{content.business.city}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={13} style={{ color: "#2eb8a0" }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>{content.business.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={13} style={{ color: "#2eb8a0" }} />
                <span className="text-sm" style={{ color: "rgba(255,255,255,0.45)" }}>{content.business.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divisor */}
        <div className="h-px mb-6" style={{ background: "rgba(255,255,255,0.07)" }} />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-3">
          <p className="text-xs" style={{ color: "rgba(255,255,255,0.25)" }}>{content.footer.copyright}</p>
          <a href={content.footer.creditUrl} target="_blank" rel="noopener noreferrer"
            className="text-xs transition-colors duration-200"
            style={{ color: "rgba(255,255,255,0.25)" }}
            onMouseEnter={e => e.target.style.color = "#2eb8a0"}
            onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.25)"}
          >
            {content.footer.credit}
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
