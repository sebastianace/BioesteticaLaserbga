// Horario del centro y hora de Bucaramanga (UTC-5, sin cambio de hora).
// Las fechas se corren 5 horas y se leen siempre con getUTC*, así da igual dónde esté el visitante.

export const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

export type Dia = { id: string; semana: number; num: number; mes: string; hoy: boolean };
export type Franja = { nombre: string; rango: string; fin: number };

const ahora = () => new Date(Date.now() - 5 * 3600e3);
const horaDe = (f: Date) => f.getUTCHours() + f.getUTCMinutes() / 60;

/** [abre, cierra] según el día de la semana, o null si está cerrado. */
const horas = (semana: number): [number, number] | null =>
  semana === 0 ? null : semana === 6 ? [9, 15] : [8.5, 18];

export const franjas = (semana: number): Franja[] =>
  semana === 6
    ? [{ nombre: 'Mañana', rango: '9:00 a 12:00', fin: 12 }, { nombre: 'Tarde', rango: '12:00 a 3:00', fin: 15 }]
    : [{ nombre: 'Mañana', rango: '8:30 a 12:00', fin: 12 }, { nombre: 'Mediodía', rango: '12:00 a 3:00', fin: 15 }, { nombre: 'Tarde', rango: '3:00 a 6:00', fin: 18 }];

/** Los seis próximos días con atención. Hoy solo sale si todavía queda una franja. */
export function proximosDias(): Dia[] {
  const n = ahora();
  const out: Dia[] = [];
  for (let i = 0; out.length < 6; i++) {
    const f = new Date(n.getTime() + i * 864e5);
    const h = horas(f.getUTCDay());
    if (!h || (i === 0 && horaDe(n) >= h[1] - 1)) continue;
    out.push({ id: f.toISOString().slice(0, 10), semana: f.getUTCDay(), num: f.getUTCDate(), mes: MESES[f.getUTCMonth()], hoy: i === 0 });
  }
  return out;
}

export const franjasDe = (dia: Dia) =>
  franjas(dia.semana).filter((f) => !dia.hoy || horaDe(ahora()) < f.fin - 1);

const reloj = (h: number) =>
  `${((Math.floor(h) + 11) % 12) + 1}:${h % 1 ? '30' : '00'} ${h < 12 ? 'a. m.' : 'p. m.'}`;

export function estado(): { abierto: boolean; texto: string; semana: number } {
  const n = ahora();
  const semana = n.getUTCDay();
  const h = horas(semana);
  const x = horaDe(n);
  if (h && x >= h[0] && x < h[1]) return { abierto: true, semana, texto: `Abierto hoy hasta las ${reloj(h[1])}, con cita previa.` };
  let i = h && x < h[0] ? 0 : 1;
  while (!horas((semana + i) % 7)) i++;
  const d = (semana + i) % 7;
  const cuando = i === 0 ? 'hoy' : i === 1 ? 'mañana' : `el ${DIAS[d]}`;
  return { abierto: false, semana, texto: `Cerrado en este momento. Abre ${cuando} a las ${reloj(horas(d)![0])} Puedes dejar tu mensaje.` };
}
