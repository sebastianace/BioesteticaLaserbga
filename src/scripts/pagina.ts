// Interacción de la página. El contenido ya viene escrito en el HTML:
// aquí solo se marca lo que la persona elige y se arma el mensaje de WhatsApp.
import { BONOS, LUZ_INICIAL, PUNTOS, TEMAS, type BonoId, type TemaId } from '../data/contenido';
import { enlaceWa, NEGOCIO } from '../data/negocio';
import { DIAS, estado, franjas, franjasDe, proximosDias } from './horario';

const $ = <T extends HTMLElement = HTMLElement>(s: string) => document.querySelector<T>(s)!;
const $$ = <T extends HTMLElement = HTMLElement>(s: string) => [...document.querySelectorAll<T>(s)];

/* ---------- Lo que la persona va eligiendo ---------- */
const S = {
  tema: null as TemaId | null,
  zonas: new Set<string>(),
  dia: null as string | null,
  franja: null as string | null,
  bono: 'limpieza' as BonoId,
};
const dias = proximosDias();
const diaElegido = () => dias.find((d) => d.id === S.dia);

/* ---------- Mensaje de WhatsApp ---------- */
const lista = (a: string[]) => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} y ${a.at(-1)}`);

function mensaje() {
  const lineas = ['Hola, Carolay. Vengo de la página.'];
  let q = S.tema ? `Quiero una valoración para ${TEMAS[S.tema].msg}` : 'Quiero agendar una valoración';
  if (S.tema === 'vello' && S.zonas.size) q += ` en ${lista([...S.zonas].map((z) => z.toLowerCase()))}`;
  lineas.push(`${q}.`);
  const d = diaElegido();
  if (d) {
    let c = `Me queda bien el ${DIAS[d.semana]} ${d.num} de ${d.mes}`;
    const f = franjas(d.semana).find((x) => x.nombre === S.franja);
    if (f) c += `, de ${f.rango}`;
    lineas.push(`${c}.`);
  }
  return lineas.join('\n');
}

/* ---------- Dibujo ---------- */
const marcar = (dato: string, activo: (valor: string) => boolean) =>
  $$(`[data-${dato}]`).forEach((b) => b.setAttribute('aria-pressed', String(activo(b.dataset[dato]!))));

const chip = (texto: string, datos: string) => `<button type="button" aria-pressed="false" ${datos}>${texto}</button>`;

function dibujarFranjas() {
  const caja = $('#c-franja');
  const d = diaElegido() ?? dias.find((x) => !x.hoy)!;
  const html = franjasDe(d).map((f) => chip(`${f.nombre}, ${f.rango}`, `data-franja="${f.nombre}"`)).join('');
  if (caja.dataset.html === html) return; // si no cambió, no se toca y el teclado conserva el foco
  caja.dataset.html = html;
  caja.innerHTML = html;
}

function pintar() {
  dibujarFranjas();
  marcar('tema', (v) => v === S.tema);
  marcar('zona', (v) => S.zonas.has(v));
  marcar('dia', (v) => v === S.dia);
  marcar('franja', (v) => v === S.franja);
  $('#c-zonas-caja').hidden = S.tema !== 'vello';
  const t = mensaje();
  $('#mensaje').textContent = t;
  $$<HTMLAnchorElement>('[data-wa]').forEach((a) => { a.href = enlaceWa(t); });
  $('#flotante-t').textContent = S.tema ? TEMAS[S.tema].nombre : `Valoración ${NEGOCIO.valoracion}`;
}

function verPunto(id: string) {
  marcar('punto', (v) => v === id);
  $$('[data-ficha]').forEach((f) => { f.hidden = f.dataset.ficha !== id; });
}

function verLuz(id: string) {
  marcar('luz', (v) => v === id);
  $$('[data-luz-texto]').forEach((t) => { t.hidden = t.dataset.luzTexto !== id; });
  $$('[data-foto]').forEach((i) => {
    const on = i.dataset.foto === id;
    i.classList.toggle('on', on);
    i.setAttribute('aria-hidden', String(!on));
  });
}

function verBono() {
  const nombre = $<HTMLInputElement>('#bono-para').value.trim();
  const que = BONOS[S.bono].texto;
  marcar('bono', (v) => v === S.bono);
  $('#bono-nombre').textContent = nombre || 'alguien especial';
  $('#bono-texto').textContent = `Vale por ${que}`;
  $<HTMLAnchorElement>('#bono-wa').href = enlaceWa(`Hola, Carolay. Quiero regalar un bono de ${que}${nombre ? ` para ${nombre}` : ''}. ¿Qué valor tiene y cómo lo entrego?`);
}

function verEstado() {
  const e = estado();
  $('#estado').textContent = e.texto;
  $('#estado').classList.toggle('abierto', e.abierto);
  $$('#horario [data-d]').forEach((r) => r.classList.toggle('hoy', r.dataset.d!.split(' ').includes(String(e.semana))));
}

/* ---------- Acciones ---------- */
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const irA = (s: string) => $(s).scrollIntoView();

document.addEventListener('click', (ev) => {
  const b = (ev.target as HTMLElement).closest('button');
  if (!b) return;
  const d = b.dataset;

  if (d.puerta) {
    S.tema = d.puerta as TemaId;
    pintar();
    if (d.puerta === 'vello') irA('.equipos');
    else {
      verPunto(PUNTOS.find((p) => p.tema === d.puerta)!.id);
      irA('#piel');
    }
  } else if (d.punto) verPunto(d.punto);
  else if (d.luz) verLuz(d.luz);
  else if (d.mover) $('#carrete').scrollBy({ left: Number(d.mover) * 608, behavior: quieto.matches ? 'auto' : 'smooth' });
  else if (d.anotar) {
    S.tema = d.anotar as TemaId;
    pintar();
    irA('#cita');
  } else if (d.bono) {
    S.bono = d.bono as BonoId;
    verBono();
  } else if (d.zona) {
    if (!S.zonas.delete(d.zona)) S.zonas.add(d.zona);
    S.tema = 'vello';
    pintar();
  } else if (d.tema) {
    S.tema = S.tema === d.tema ? null : (d.tema as TemaId);
    pintar();
  } else if (d.dia) {
    S.dia = S.dia === d.dia ? null : d.dia;
    const dia = diaElegido();
    if (dia && !franjasDe(dia).some((f) => f.nombre === S.franja)) S.franja = null;
    pintar();
  } else if (d.franja) {
    S.franja = S.franja === d.franja ? null : d.franja;
    if (S.franja && !S.dia) S.dia = dias.find((x) => !x.hoy)!.id;
    pintar();
  }
});

$('#zonas-ir').addEventListener('click', () => { S.tema = 'vello'; pintar(); });
$('#bono-para').addEventListener('input', verBono);
$<HTMLInputElement>('#inicia').addEventListener('change', (e) => {
  const si = (e.target as HTMLInputElement).checked;
  $$('[data-destino]').forEach((p) => { p.hidden = (p.dataset.destino === 'si') !== si; });
});

/* ---------- Menú en celular ---------- */
const btn = $('#menu-btn');
const menu = $('#menu');
const menuAbierto = () => btn.getAttribute('aria-expanded') === 'true';
const abrirMenu = (v: boolean) => {
  menu.classList.toggle('abierto', v);
  btn.setAttribute('aria-expanded', String(v));
  btn.textContent = v ? 'Cerrar' : 'Menú';
};
btn.addEventListener('click', () => abrirMenu(!menuAbierto()));
menu.addEventListener('click', (e) => { if ((e.target as HTMLElement).closest('a')) abrirMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menuAbierto()) { abrirMenu(false); btn.focus(); } });

/* ---------- Portada: la luz sigue el cursor ---------- */
const portada = $('.portada');
portada.addEventListener('pointermove', (e) => {
  if (quieto.matches || e.pointerType !== 'mouse') return;
  const r = portada.getBoundingClientRect();
  portada.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
  portada.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
});

/* ---------- El botón flotante se esconde donde ya hay uno grande ---------- */
const visibles = new Set<Element>();
const ojo = new IntersectionObserver((es) => {
  es.forEach((e) => (e.isIntersecting ? visibles.add(e.target) : visibles.delete(e.target)));
  $('#flotante').hidden = visibles.size > 0;
});
[portada, $('#cita'), $('#bono')].forEach((e) => ojo.observe(e));

/* ---------- Arranque ---------- */
$('#c-dia').innerHTML = dias
  .map((d) => chip(`${d.hoy ? 'hoy' : DIAS[d.semana].slice(0, 3)}<b>${d.num}</b>${d.mes.slice(0, 3)}`, `data-dia="${d.id}" aria-label="${DIAS[d.semana]} ${d.num} de ${d.mes}"`))
  .join('');
verLuz(LUZ_INICIAL);
verBono();
pintar();
verEstado();
setInterval(verEstado, 60000);
