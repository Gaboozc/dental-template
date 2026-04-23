# 🦷 Guía de Personalización — Template Clínica Dental

Convierte este template en el sitio real de tu clínica en menos de una hora.
No necesitas saber programar para los cambios más importantes.

---

## ✅ Requisitos

- [Node.js 18+](https://nodejs.org)
- Editor de texto recomendado: [VS Code](https://code.visualstudio.com)

```bash
npm install && npm run dev
# Abre http://localhost:5173
```

---

## 📝 Paso 1 — Datos de tu clínica

Abre `src/data/content.js` → sección `business`:

```js
name:     "Clínica Dental Sonríe",
tagline:  "Tu sonrisa, nuestra especialidad",
phone:    "+52 55 1234 5678",
whatsapp: "5215512345678",   // Sin espacios ni símbolos
email:    "hola@tuclinica.com",
address:  "Av. Reforma 456, Colonia Doctores",
city:     "Ciudad de México, CDMX",
```

---

## 💬 Paso 2 — Mensaje de WhatsApp

En `content.js` → `appointment.whatsappMessage`:
```js
"Hola, me gustaría agendar una consulta dental. ¿Tienen disponibilidad esta semana?"
```

---

## ✂️ Paso 3 — Servicios y precios

En `content.js` → `services.items`. Cada servicio tiene:
- `title` — Nombre del servicio
- `description` — Descripción breve
- `duration` — Tiempo estimado
- `price` — Precio con formato `"Desde $400"`
- `popular: true` — Marca el servicio como "más solicitado"

---

## 👩‍⚕️ Paso 4 — Equipo de doctores

En `content.js` → `team.members`. Por cada doctor:
- `name` — Nombre completo con título (Dr. / Dra.)
- `specialty` — Especialidad o cargo
- `bio` — Descripción en 1-2 oraciones
- `photo` — URL de foto profesional (Cloudinary recomendado)
- `credentials` — Array de 3 credenciales académicas

---

## 🖼️ Paso 5 — Logo

En `src/components/layout/Navbar.jsx`, reemplaza `<PlaceholderLogo>` por:
```jsx
<img src="/logo.svg" alt="Logo clínica" className="h-8 w-auto" />
```

Coloca tu logo en `public/logo.svg`.

---

## 🎨 Paso 6 — Colores de tu marca

Abre `src/styles/theme.js`:
```js
primary:   "#2eb8a0",  // Verde menta → tu color principal
secondary: "#1a3a5c",  // Azul marino → títulos y navbar oscuro
bg:        "#f8faff",  // Fondo blanco nube → puedes mantener o aclarar
```

También actualiza `src/index.css` sección `:root`.

---

## 🎁 Paso 7 — Oferta de consulta gratis

En `content.js` → `appointment.highlight`:
```js
highlight: "🎁 Primera consulta GRATIS"
```
Si no ofreces consulta gratis, cámbialo por otro gancho como:
```js
highlight: "✦ Sin tiempo de espera con cita previa"
```

---

## 🚀 Paso 8 — Publicar en Vercel

```bash
npm run build
```
Sube a [vercel.com](https://vercel.com) conectando tu repositorio de GitHub.
El deploy toma menos de 2 minutos y es gratuito.

---

## 🆘 Soporte

**AlphaDev Studios** · [alphadevstudios.com](https://alphadevstudios.com)
