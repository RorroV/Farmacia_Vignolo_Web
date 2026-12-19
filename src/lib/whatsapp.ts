export function urlWhatsapp(numero: string, texto?: string) {
  if (!texto) return `https://wa.me/${numero}`;
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}

export function urlConsultaPreparado(numero: string, titulo: string, badge: string) {
  return urlWhatsapp(
    numero,
    `Hola Farmacia Vignolo! Quisiera consultar sobre el preparado: *${titulo}* (${badge}). ¿Podrían brindarme información y disponibilidad?`,
  );
}
