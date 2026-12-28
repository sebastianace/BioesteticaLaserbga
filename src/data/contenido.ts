// Textos de la página. `img` es el nombre del archivo en src/assets/img, sin extensión.
// `pos` dice qué parte de la foto queda visible al recortarla.

export type TemaId = 'limpieza' | 'acne' | 'manchas' | 'firmeza' | 'vello';
export type LuzId = 'azul' | 'ambar' | 'roja' | 'infra';
export type BonoId = 'limpieza' | 'valoracion' | 'sorpresa';

/** Tratamientos. `msg` es lo que se escribe en WhatsApp. */
export const TEMAS: Record<TemaId, { nombre: string; guia: string; msg: string; img: string; alt: string; pos: string }> = {
  limpieza: { nombre: 'Limpieza facial', guia: 'Con luz LED', msg: 'limpieza facial con LED', img: 'facial-crema', alt: 'Crema sobre el rostro durante un facial', pos: '40% 50%' },
  acne: { nombre: 'Acné y cicatrices', guia: 'Brotes y marcas', msg: 'acné o cicatrices', img: 'facial-acne', alt: 'Clienta con toalla en la cabeza durante un facial', pos: '50% 78%' },
  manchas: { nombre: 'Manchas y melasma', guia: 'Tonos disparejos', msg: 'manchas o melasma', img: 'luz-roja', alt: 'Clienta bajo los paneles de luz roja', pos: '70% 60%' },
  firmeza: { nombre: 'Rejuvenecimiento', guia: 'Líneas y firmeza', msg: 'rejuvenecimiento facial', img: 'carolay-liftin', alt: 'Carolay junto al equipo Lift-IN Plus', pos: '55% 0' },
  vello: { nombre: 'Depilación', guia: 'Rostro y cuerpo', msg: 'depilación', img: 'carolay-laser', alt: 'Carolay con el cabezal del equipo', pos: '45% 50%' },
};

/** Puntos del mapa del rostro. `x` e `y` son porcentajes sobre el dibujo. */
export const PUNTOS: { id: string; x: number; y: number; tema: TemaId; titulo: string; texto: string; primero: string }[] = [
  { id: 'frente', x: 51, y: 35, tema: 'firmeza', titulo: 'Frente', texto: 'Aquí se marcan primero las líneas de expresión, sobre todo si pasas tiempo al sol o frunces el ceño.', primero: 'Se empieza por ver qué tan profundas son y cómo está la hidratación de la piel.' },
  { id: 'ojos', x: 72, y: 48, tema: 'firmeza', titulo: 'Contorno de ojos', texto: 'Es la piel más delgada del rostro. Por eso muestra antes el cansancio y las líneas finas.', primero: 'Se empieza suave: esta zona pide sesiones cortas y mucha protección.' },
  { id: 'nariz', x: 52, y: 52.5, tema: 'limpieza', titulo: 'Nariz y poros', texto: 'Los poros se llenan de grasa y se ven más abiertos. Exprimirlos en casa puede dejar marcas.', primero: 'Se empieza con una limpieza facial profunda, acompañada de luz LED.' },
  { id: 'mejilla', x: 31, y: 58, tema: 'manchas', titulo: 'Mejillas', texto: 'Es donde más aparecen el melasma y las manchas de sol. No todas las manchas se tratan igual.', primero: 'Se empieza por reconocer qué tipo de mancha tienes. De eso depende el plan.' },
  { id: 'labio', x: 45, y: 62.5, tema: 'vello', titulo: 'Labio superior', texto: 'El vello de esta zona es fino y se nota más cuando la piel se irrita por la cera o la cuchilla.', primero: 'Se empieza por revisar el color del vello y de tu piel, para saber si la depilación con luz te sirve.' },
  { id: 'menton', x: 57, y: 73.5, tema: 'acne', titulo: 'Mentón y mandíbula', texto: 'Los brotes que se repiten aquí pueden dejar marcas si se tocan o se resecan de más.', primero: 'Se empieza por calmar la piel. Las marcas se trabajan después.' },
];
export const PUNTO_INICIAL = 'mejilla';

/** Luces del Recover LED. */
export const LUCES: Record<LuzId, { nombre: string; nm: number; img: string; alt: string; pos: string; texto: string }> = {
  azul: { nombre: 'Azul', nm: 415, img: 'luz-violeta', alt: 'Clienta con los ojos protegidos bajo luz azul', pos: '50% 72%', texto: 'Se usa sobre todo en pieles con brotes y exceso de grasa.' },
  ambar: { nombre: 'Ámbar', nm: 585, img: 'led-pantalla', alt: 'Pantalla del Recover LED con las luces azul y ámbar activas durante una sesión', pos: '50% 70%', texto: 'Acompaña el cuidado de pieles apagadas o sensibles. Se puede combinar con la azul, como en esta sesión.' },
  roja: { nombre: 'Roja', nm: 660, img: 'luz-roja', alt: 'Clienta con el rostro iluminado por paneles de luz roja', pos: '50% 50%', texto: 'Acompaña el cuidado de la firmeza y la textura. La sesión se hace en reposo, con los ojos protegidos.' },
  infra: { nombre: 'Infrarroja', nm: 830, img: 'carolay-equipo-luz', alt: 'Carolay junto al Recover LED', pos: '50% 20%', texto: 'No se ve a simple vista. Carolay decide si la suma a tu protocolo después de revisar tu piel.' },
};
export const LUZ_INICIAL: LuzId = 'roja';

/** Testimonios reales publicados por el centro. No agregar ninguno que no exista en su Instagram. */
export const HISTORIAS = [
  { nombre: 'Sandra', tema: 'Limpieza facial', img: 'historia-sandra', reel: 'DMG1ZnOu9J-' },
  { nombre: 'Fernando', tema: 'Cambios naturales', img: 'historia-fernando', reel: 'Df2xgKcz8Q3' },
  { nombre: 'Jeisson', tema: 'Acné', img: 'historia-jeisson', reel: 'DGGiL4bO-6y' },
  { nombre: 'Su experiencia', tema: 'En Bioestética Láser', img: 'historia-clienta', reel: 'DD7d_eHpx69' },
  { nombre: 'Su experiencia', tema: 'Acné y cicatrices', img: 'historia-acne', reel: 'C9LD2M6Jeu2' },
  { nombre: 'Su experiencia', tema: 'Cicatrices de acné', img: 'historia-cicatrices', reel: 'C8nAqQFpZMb' },
];

export const BONOS: Record<BonoId, { nombre: string; texto: string }> = {
  limpieza: { nombre: 'Limpieza facial', texto: 'una limpieza facial' },
  valoracion: { nombre: 'Valoración', texto: 'una valoración de piel' },
  sorpresa: { nombre: 'Que Carolay me aconseje', texto: 'un tratamiento a su medida' },
};

export const ZONAS = ['Rostro', 'Axilas', 'Bikini', 'Piernas'];

export const PREGUNTAS = [
  { p: '¿Cuántas sesiones voy a necesitar?', r: 'Depende de tu piel y de lo que quieras tratar. En la valoración Carolay te da un número estimado y te explica cada cuánto se hacen.' },
  { p: '¿Estas tecnologías sirven para cualquier piel?', r: 'No siempre. El tono de piel, el sol reciente, algunos medicamentos y el embarazo pueden cambiar el plan. Cuéntaselo a Carolay antes de empezar.' },
  { p: '¿La depilación es para siempre?', r: 'Logra una reducción duradera del vello. Con el tiempo puede salir algo de vello y hacer falta un repaso.' },
  { p: '¿Cómo me preparo para una sesión?', r: 'Evita el sol en las semanas previas, llega sin maquillaje ni cremas en la zona y avisa si usas retinoides o ácidos. Carolay te da las indicaciones exactas para tu caso.' },
  { p: '¿Qué incluye la valoración?', r: 'La revisión de tu piel y una explicación de tus opciones. Cuesta $80.000 y se abona si inicias un tratamiento.' },
];
