// ============================================================
// content.js — Contenido editable de la Clínica Dental
// Reemplaza los valores {{...}} con la info real del negocio
// ============================================================

export const content = {

  // Datos principales del negocio
  business: {
    name: "{{Nombre de la Clínica Dental}}",
    tagline: "{{Tu sonrisa, nuestra especialidad}}",
    description: "{{Clínica dental con más de X años brindando atención de calidad con tecnología de vanguardia y el trato cálido que mereces.}}",
    phone: "{{+52 55 0000 0000}}",
    whatsapp: "{{5215500000000}}",
    email: "{{contacto@tuclinica.com}}",
    address: "{{Calle y número, Colonia}}",
    city: "{{Ciudad, Estado}}",
    hours: {
      weekdays: "Lunes a Viernes: 9:00 – 19:00",
      saturday: "Sábado: 9:00 – 14:00",
      sunday: "Domingo: Cerrado",
    },
    social: {
      instagram: "{{https://instagram.com/tuclinica}}",
      facebook: "{{https://facebook.com/tuclinica}}",
    },
  },

  // Sección Hero
  hero: {
    badge: "✦ Tecnología de última generación",
    headline: "{{Tu Sonrisa\nMerece lo Mejor}}",
    subheadline: "{{Atención dental personalizada, sin dolor y con resultados que hablan por sí solos. Agenda tu cita hoy.}}",
    cta: {
      primary: "Agendar Cita",
      secondary: "Ver Servicios",
    },
    backgroundImage: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=1600&q=85",
    // Badges de confianza que aparecen en el hero
    trustBadges: [
      { icon: "shield-check", label: "Tratamientos sin dolor" },
      { icon: "award", label: "Más de {{10}} años de experiencia" },
      { icon: "users", label: "{{+2,000}} pacientes atendidos" },
    ],
    stats: [
      { value: "{{+2,000}}", label: "Pacientes satisfechos" },
      { value: "{{10+}}", label: "Años de experiencia" },
      { value: "{{98%}}", label: "Tasa de satisfacción" },
    ],
  },

  // Servicios dentales
  services: {
    sectionTitle: "Nuestros Servicios",
    sectionSubtitle: "{{Tratamientos completos para toda la familia, desde limpieza preventiva hasta rehabilitación oral avanzada}}",
    items: [
      {
        id: 1,
        icon: "sparkles",
        color: "#2eb8a0",
        title: "Limpieza Dental",
        description: "{{Profilaxis profesional con ultrasonido y pulido para eliminar sarro y manchas. Incluye revisión completa.}}",
        duration: "45 min",
        price: "Desde ${{400}}",
        popular: false,
      },
      {
        id: 2,
        icon: "zap",
        color: "#f59e0b",
        title: "Blanqueamiento",
        description: "{{Blanqueamiento dental profesional con láser o cubetas personalizadas. Hasta {{8}} tonos más blanco.}}",
        duration: "60 min",
        price: "Desde ${{1,800}}",
        popular: true,
      },
      {
        id: 3,
        icon: "shield",
        color: "#3b82f6",
        title: "Ortodoncia",
        description: "{{Brackets metálicos, estéticos o alineadores invisibles. Plan personalizado con seguimiento mensual.}}",
        duration: "Tratamiento",
        price: "Desde ${{8,000}}",
        popular: false,
      },
      {
        id: 4,
        icon: "activity",
        color: "#ef4444",
        title: "Endodoncia",
        description: "{{Tratamiento de conductos con técnica rotatoria y sin dolor. Salva dientes que de otro modo perderías.}}",
        duration: "90 min",
        price: "Desde ${{2,500}}",
        popular: false,
      },
      {
        id: 5,
        icon: "layers",
        color: "#8b5cf6",
        title: "Implantes",
        description: "{{Implantes de titanio de alta calidad. La solución definitiva y natural para dientes perdidos.}}",
        duration: "Proceso",
        price: "Desde ${{12,000}}",
        popular: false,
      },
      {
        id: 6,
        icon: "smile",
        color: "#2eb8a0",
        title: "Odontopediatría",
        description: "{{Atención especializada para niños desde los 2 años. Consulta amigable y sin miedo al dentista.}}",
        duration: "40 min",
        price: "Desde ${{350}}",
        popular: false,
      },
    ],
  },

  // Por qué elegirnos
  whyUs: {
    sectionTitle: "¿Por Qué Elegirnos?",
    sectionSubtitle: "{{Nuestra diferencia está en los detalles, la tecnología y el trato humano}}",
    items: [
      {
        id: 1,
        icon: "cpu",
        title: "Tecnología Digital",
        description: "{{Radiografías digitales, escáner intraoral 3D y láser dental para diagnósticos precisos y tratamientos más rápidos.}}",
      },
      {
        id: 2,
        icon: "heart",
        title: "Sin Dolor, de Verdad",
        description: "{{Anestesia computarizada y técnicas modernas que eliminan el miedo al dentista. Tu comodidad es nuestra prioridad.}}",
      },
      {
        id: 3,
        icon: "clock",
        title: "Horarios Flexibles",
        description: "{{Abiertos de lunes a sábado con horario extendido. Porque tu salud no puede esperar a que tengas tiempo libre.}}",
      },
      {
        id: 4,
        icon: "credit-card",
        title: "Planes de Pago",
        description: "{{Financiamiento sin intereses hasta {{12}} meses. Cuida tu sonrisa sin preocuparte por el costo.}}",
      },
    ],
  },

  // Equipo de doctores
  team: {
    sectionTitle: "Nuestro Equipo",
    sectionSubtitle: "{{Profesionales certificados, comprometidos con tu salud bucal}}",
    members: [
      {
        id: 1,
        name: "Dra. {{Nombre Apellido}}",
        specialty: "Directora — Ortodoncia",
        bio: "{{Especialista en ortodoncia con más de X años de experiencia. Certificada por la Sociedad Mexicana de Ortodoncia.}}",
        photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&q=80",
        credentials: ["{{Cédula Prof. 0000000}}", "{{Universidad Nacional}}", "{{Especialidad 2015}}"],
      },
      {
        id: 2,
        name: "Dr. {{Nombre Apellido}}",
        specialty: "Implantología y Cirugía",
        bio: "{{Cirujano oral con experiencia en implantes de titanio y cirugías reconstructivas. Más de X casos exitosos.}}",
        photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&q=80",
        credentials: ["{{Cédula Prof. 0000000}}", "{{UNAM — Cirugía Oral}}", "{{Especialidad 2017}}"],
      },
      {
        id: 3,
        name: "Dra. {{Nombre Apellido}}",
        specialty: "Odontopediatría",
        bio: "{{Especialista en atención infantil, comprometida con crear experiencias positivas y sin miedo para los pequeños.}}",
        photo: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400&q=80",
        credentials: ["{{Cédula Prof. 0000000}}", "{{Especialidad Pediátrica}}", "{{Certificada 2019}}"],
      },
    ],
  },

  // Testimonios de pacientes
  testimonials: {
    sectionTitle: "Lo que Dicen Nuestros Pacientes",
    items: [
      {
        id: 1,
        name: "{{Ana R.}}",
        role: "Paciente de ortodoncia",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
        text: "{{Terminé mi tratamiento de ortodoncia y el resultado superó mis expectativas. El equipo siempre fue muy paciente y profesional. ¡100% recomendado!}}",
        rating: 5,
        treatment: "Ortodoncia",
      },
      {
        id: 2,
        name: "{{Carlos M.}}",
        role: "Paciente de implante",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80",
        text: "{{Tenía mucho miedo al procedimiento del implante pero fue completamente sin dolor. Ahora no lo noto, se siente como un diente natural.}}",
        rating: 5,
        treatment: "Implante dental",
      },
      {
        id: 3,
        name: "{{María T.}}",
        role: "Paciente frecuente",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&q=80",
        text: "{{Llevo 3 años yendo con mis hijos. La Dra. los trata con mucha paciencia y ya no le tienen miedo al dentista. El mejor regalo que les pude dar.}}",
        rating: 5,
        treatment: "Odontopediatría",
      },
    ],
  },

  // CTA de cita
  appointment: {
    headline: "{{Agenda tu Consulta}}",
    subheadline: "{{Primera consulta de diagnóstico sin costo. Descubre qué necesita tu sonrisa.}}",
    highlight: "🎁 Primera consulta GRATIS",
    cta: "Agendar por WhatsApp",
    whatsappMessage: "Hola, me gustaría agendar una consulta dental. ¿Tienen disponibilidad?",
    note: "{{Respondemos en menos de 15 minutos en horario de atención.}}",
  },

  // Navegación
  nav: {
    links: [
      { label: "Inicio", href: "/" },
      { label: "Servicios", href: "/servicios" },
      { label: "Equipo", href: "/equipo" },
      { label: "Citas", href: "/citas" },
    ],
    ctaText: "Agendar Cita",
  },

  // Footer
  footer: {
    tagline: "{{Cuidando tu salud bucal con tecnología y calidez humana.}}",
    copyright: `© ${new Date().getFullYear()} {{Nombre de la Clínica}}. Todos los derechos reservados.`,
    credit: "Diseñado por AlphaDev Studios",
    creditUrl: "https://alphadevstudios.com",
  },
}

export default content
