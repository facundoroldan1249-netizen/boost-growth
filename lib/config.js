// CONFIGURACIÓN EDITABLE: cambiá solo este archivo para precios, contacto y planes
export const CFG = {
  marca: "BOOST GROWTH",
  whatsapp: "5493424341914",
  instagram: "https://instagram.com/",
  facebook: "https://facebook.com/",
  planes: [
    { n: "Plan Básico", d: "Gestión inicial para ordenar tus redes.", precio: "$ 29.000", per: "/mes", posts: 8, reels: 2, rec: false,
      inc: ["Gestión de 1 red social", "Calendario de contenido mensual", "Diseño de publicaciones", "Respuesta a mensajes y comentarios"] },
    { n: "Plan Profesional", d: "Gestión integral con creación de contenido.", precio: "$ 39.000", per: "/mes", posts: 12, reels: 4, rec: true,
      inc: ["Gestión de Instagram y Facebook", "Calendario y estrategia de contenido", "Diseño de publicaciones e historias", "Edición de reels", "Gestión de comunidad", "Informe mensual"] },
    { n: "Plan Premium", d: "Estrategia, contenido, gestión y publicidad.", precio: "$ 43.000", per: "/mes", posts: 16, reels: 8, rec: false,
      inc: ["Todo lo del Plan Profesional", "Estrategia de crecimiento", "Publicidad en redes sociales", "Optimización de campañas", "Reunión mensual de seguimiento"] },
  ],
};
export const wa = (t) => `https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(t)}`;
