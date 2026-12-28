# Bioestética Láser BGA

Página del centro de estética de Carolay Gamboa en Sotomayor, Bucaramanga. Está hecha con [Astro](https://astro.build) y se aloja en Vercel. La meta es conseguir valoraciones agendadas por WhatsApp.

## Trabajar en tu computador

Necesitas Node 22.23.4 o más nuevo (`node -v` te dice cuál tienes).

```bash
npm install     # solo la primera vez
npm run dev     # abre http://localhost:4321 y se actualiza al guardar
```

Otros comandos:

```bash
npm run check   # busca errores antes de subir cambios
npm run build   # crea la versión final en dist/
npm run preview # muestra esa versión final
```

## Dónde está cada cosa

| Quiero cambiar | Archivo |
| --- | --- |
| Teléfono, dirección o precio de la valoración | `src/data/negocio.ts` |
| Tratamientos, preguntas, testimonios, luces | `src/data/contenido.ts` |
| Colores y letra | `src/styles/global.css` |
| Una sección, con su diseño | `src/components/` |
| El orden de las secciones | `src/pages/index.astro` |
| Título y descripción en Google | `src/layouts/Base.astro` |
| Horario | `src/scripts/horario.ts`, `src/components/Llegar.astro` y `src/layouts/Base.astro` |
| Mensaje de WhatsApp | `src/scripts/pagina.ts` |
| Fotos | `src/assets/img/` |

El precio de la valoración también aparece escrito en una pregunta de `contenido.ts` y en la descripción de `Base.astro`.

`fotos-originales/` guarda las fotos de la página anterior. No se publican.

## Ramas

`main` es lo que ven los clientes. Los cambios se hacen en otra rama y solo pasan a `main` cuando están aprobados.
