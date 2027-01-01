// Datos del centro. Se cambian aquí una sola vez y se actualizan en toda la página.
export const NEGOCIO = {
  nombre: 'Bioestética Láser',
  nombreCompleto: 'Bioestética Laser BGA',
  propietaria: 'Carolay Gamboa Ocampo',
  telefono: '573158473565',
  telefonoVisible: '315 847 3565',
  direccion: 'Cl. 42 #27A-08',
  barrio: 'Sotomayor',
  ciudad: 'Bucaramanga',
  mapa: 'https://www.google.com/maps/search/?api=1&query=Cl.%2042%20%2327A-08%2C%20Sotomayor%2C%20Bucaramanga',
  mapaIncrustado: 'https://maps.google.com/maps?q=Calle+42+%2327A-08,+Sotomayor,+Bucaramanga,+Santander,+Colombia&hl=es&output=embed',
  instagram: 'https://www.instagram.com/bioesteticalaserbga/',
  valoracion: '$80.000',
};

/** Arma un enlace de WhatsApp con el mensaje ya escrito. */
export const enlaceWa = (mensaje: string) =>
  `https://wa.me/${NEGOCIO.telefono}?text=${encodeURIComponent(mensaje)}`;
