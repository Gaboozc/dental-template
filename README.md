# Template Clínica Dental — AlphaDev Studios

Template de sitio web premium para clínicas dentales y consultorios odontológicos.
Estética **Clean Clinic Premium**: blanco, minimalista, confiable.

---

## 🚀 Inicio rápido

```bash
npm install
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

## 📦 Build de producción

```bash
npm run build
```

Archivos listos para deploy en `/dist`.

---

## 🛠️ Stack

| Tecnología | Versión | Uso |
|---|---|---|
| React | 18 | Framework UI |
| Vite | 5 | Build tool |
| Tailwind CSS | 3 | Estilos utilitarios |
| Framer Motion | 11 | Animaciones |
| React Router DOM | 6 | Navegación multipágina |
| Lucide React | latest | Íconos |

**Node.js requerido:** v18+

---

## 📁 Estructura

```
src/
├── components/
│   ├── layout/     # Navbar, Footer, WhatsAppButton
│   ├── ui/         # PlaceholderLogo, SectionHeader
│   └── sections/   # Hero, Services, WhyUs, Team, Testimonials+CTA
├── pages/          # Home, ServiciosPage, EquipoPage, CitasPage
├── data/
│   └── content.js  # ← TODO el texto editable aquí
└── styles/
    ├── theme.js     # ← Colores y tipografía
    └── animations.js
```

---

## 📄 Páginas incluidas

| Ruta | Contenido |
|---|---|
| `/` | Hero + Servicios + Por qué elegirnos + Equipo + Testimonios + CTA |
| `/servicios` | 6 servicios con precios, duración y botón de agendar por servicio |
| `/equipo` | Perfiles completos de los doctores con foto grande y credenciales |
| `/citas` | Proceso de agendamiento paso a paso + datos de contacto + horarios |

---

## 🎨 Paleta de colores

| Variable | Color | Uso |
|---|---|---|
| `primary` | `#2eb8a0` | Verde menta — acción, acentos |
| `secondary` | `#1a3a5c` | Azul marino — títulos, navbar footer |
| `bg` | `#f8faff` | Blanco nube — fondo base |
| `text` | `#1a2b3c` | Azul oscuro — texto principal |

---

## ✏️ Personalización

Ver **CUSTOMIZE.md** para guía detallada sin tecnicismos.

---

## 📞 Soporte

**AlphaDev Studios** · [alphadevstudios.com](https://alphadevstudios.com)

*Template generado por AlphaDev Studios — Sistema de templates por nicho v1.0*
