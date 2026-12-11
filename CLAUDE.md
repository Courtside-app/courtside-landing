# RaketSense — Landing Page (courtside-landing)

## Product Overview

**RaketSense** (formerly Courtside, renamed Oct 2026 — the repos keep the old name for now) is an **integral management platform for racquet clubs** (tennis/padel), with analytics as the discovery further down the page (decided 5-dic-2026: the headline sells what clubs need, intelligence comes after). The buyer and only user is **whoever administers the club** (owner, manager, front desk) — not the player (clients only book through the «App del club»). Operational features (bookings, cash, members, coaches, academy, tournaments) capture the data that feeds the Panel, which is the actual differentiator.

This repo is the **marketing landing page**: a static Astro site that presents the product and offers **two entries** (Dec 2026, Phase 4): **«Probalo gratis»** — the club registers itself in the panel (`/register?ref=…`, 14-day trial, no card) — and **«Arrancá con tus datos»** — WhatsApp, the team walks the club through bringing in its data (included in the annual plan). The demo stays as a secondary link.

> Scope and doctrine live in `courtside-admin/docs/strategy/README.md` (E1–E11). Read it before changing the copy: the landing must not promise open signup for players, an app-store app, notifications or MercadoPago / online payment — those are out of scope on purpose. **The «App del club» is real and is shown** (page `/app-del-club`; it replaced the «App de clientes» in Dec 2026): the client enters by scanning the club's QR or with a link sent by WhatsApp, typing name + phone (no mail, no password); if the phone belongs to an existing client the club approves it first; they see the club's grid of the day (never who occupies a court) and request a turn, which the club confirms from the desk (or lets auto-confirm); profes book their lessons; the club sets the rules (days ahead, turns at once, whether clients may cancel). Installs from the browser, no store, no online payment, no notifications. Describe only what `courtside-admin` CLAUDE.md says the module does.

This is one of 3 repos:

- `courtside-admin` — NestJS backend + Angular admin web app (the product)
- `courtside-player` — Angular PWA for players — **frozen, out of scope (E3)**
- `courtside-landing` ← you are here

## Tech Stack

- **Framework:** Astro (SSG — zero JS by default, SEO optimized)
- **Styling:** Vanilla CSS in a `<style>` block (no Tailwind). Same visual system as the admin: **diseño B «Noche de pádel» (nov 2026)** — dark only (navy `#070e22`), lime `#d6f04a` = action and brand (the logo's dot is the ball; text on a lime button is `--sobre-accent`), celeste `--pos` = good news, coral `--neg` = needs attention (always with an arrow or text), Barlow Condensed uppercase for headings (`--font-titulo`) + Inter, 1px hairlines, 5–7px radii, tabular numbers. The hero photo is `public/img/portada.jpg` (the padel court, navy overlay). Tokens live in `src/layouts/Base.astro` (including `--cancha-padel`, the court color of the hero grid); if the admin's `styles.css` changes a B color, change it here too.
- **Deploy:** Azure Static Web Apps (Free) via `.github/workflows/azure-static-web-apps.yml`

## Project Structure

```
courtside-landing/
├── src/lib/contacto.ts          # WhatsApp, mail, panel (appUrl/altaUrl), demo, API: un solo lugar
├── src/lib/oferta.ts            # precios, prueba, garantía y cupos: copia de OFERTA del admin
├── src/layouts/Base.astro       # head (canónica, og), estilos globales (tokens), nav con secciones + menú ☰ del celu, pie, WhatsApp flotante, scripts chicos
├── src/components/Foto.astro    # hueco de foto: muestra public/img/<nombre>.* o, si falta, un dibujo de canchas (Cancha.astro)
├── src/components/Encabezado.astro # portada de una página interna (rótulo, h1, bajada, foto opcional)
├── src/components/Llamado.astro # cierre de cada página: «Probalo gratis» + «Contanos de tu club»
├── src/components/Celu.astro    # celular de ejemplo de la App del club (texto, no captura)
├── src/pages/index.astro        # Inicio: portada (grilla + celu), qué es (3 puertas), por qué, precio corto, demo, llamado
├── src/pages/funciones.astro    # gestión, inteligencia (Panel de ejemplo + 6 preguntas), para quién (tenis, pádel, academia)
├── src/pages/app-del-club.astro # cómo entra el cliente, celu, reglas del club
├── src/pages/precios.astro      # mes a mes / anual, qué incluye, Fundadores, alta con tus datos (#con-tus-datos), preguntas
├── src/pages/club-semilla.astro # Clubes Fundadores (URL vieja; /fundadores y /clubes-fundadores redirigen): precios tachados, contador, pasos
├── src/pages/nosotros.astro     # quiénes somos, lo que nos importa
├── src/pages/contacto.astro     # WhatsApp, mail, formulario («Quiero…», ¿dónde tenés tus datos?) → WhatsApp; ?motivo=datos|fundador|consulta
├── src/pages/terminos.astro     # términos y privacidad (la abre la casilla del registro del panel)
├── src/pages/404.astro          # página no encontrada (staticwebapp.config.json la sirve)
├── public/img/                  # fotos y capturas (ver «Fotos y video»)
├── public/video/                # club-semilla.mp4 + .jpg, generados
├── video-src/                   # fuente del video: club-semilla.html (escenas) + grabar.cjs (lo arma con Playwright y ffmpeg)
├── public/                      # favicon.svg = logo-mark.svg
└── astro.config.mjs
```

## Fotos y video

Las fotos se cambian **dejando el archivo con el nombre del hueco** en `public/img/` (`.webp`, `.jpg` o `.png`); no hay que tocar código. Mientras falte, `Foto.astro` dibuja canchas en su lugar.

| Archivo                | Dónde se ve                         | Qué tiene que mostrar                                              | Formato           |
| ---------------------- | ----------------------------------- | ------------------------------------------------------------------ | ----------------- |
| `portada`              | Fondo de la portada                 | Club desde arriba o cancha de polvo con gente; oscura a la izquierda (ahí va el texto) | Horizontal, 2400 px |
| `tenis`                | Tarjeta «Tenis»                     | Hoy una foto libre; cuando esté el club demo, captura de Reservas  | 16:10, 1600 px    |
| `padel`                | Tarjeta «Pádel»                     | Hoy una foto libre; después, captura de Reservas de pádel          | 16:10, 1600 px    |
| `academia`             | Tarjeta «Academia»                  | Hoy una foto libre; después, captura de Academia                   | 16:10, 1600 px    |
| `equipo`               | «Hecho por gente de club», cara 1   | En el club: foto real en una cancha                                | Vertical 4:5      |
| `equipo-ia`            | «Hecho por gente de club», cara 2   | En la IA: dando una charla de inteligencia artificial              | Vertical 4:5      |
| `semilla`              | Fondo de `/club-semilla`            | Club al atardecer, clima de arranque                               | Horizontal, 2400 px |
| `demo`                 | Marco de navegador de la demo       | Captura de la demo (hoy, su imagen de vista previa)                | 1200 × 630        |

Una foto con personas identificables (y más si hay menores) necesita el permiso de quienes aparecen antes de publicarse.

De dónde salió lo que hay hoy (nov 2026), todo de uso libre y sin atribución obligatoria:

- `tenis`, `padel`, `academia`: Unsplash (licencia Unsplash), fotos `photo-1554068865-24cecd4e34b8`, `photo-1646649853703-7645147474ba` y `photo-1687206250176-aafc1a5f8d9f`. Se eligieron sin caras reconocibles ni marcas a la vista.
- `equipo` y `equipo-ia`: fotos propias (en la cancha con una clase de fondo, de lejos; y dando una charla sobre agentes de IA).
- `demo`: imagen de vista previa de la demo guiada.
- Música del video: «Upbeat», de Alex Morgan, en Pixabay (licencia de contenido de Pixabay). Está registrada en Content ID de YouTube: si el video se sube a YouTube puede aparecer un reclamo, que se levanta con el certificado de licencia que da Pixabay en la página del tema.

Video de Clubes Semilla: `public/video/club-semilla.mp4` (y `club-semilla.jpg` de portada). **Desde dic 2026 no se muestra** (habla del programa viejo); los archivos y la fuente quedan por si se rehace. Se regenera con
`node video-src/grabar.cjs --playwright <carpeta de playwright> --ffmpeg <ffmpeg.exe> --musica video-src/audio/musica.mp3 [--voz locucion.m4a]`
(recorre las animaciones de `video-src/club-semilla.html` cuadro a cuadro; `--prueba` saca un cuadro cada 2 s para revisar). Textos y tiempos de cada escena están en ese HTML.

## Quick Start

```bash
npm install
npm run dev   # http://localhost:4321
npm run build # Static output in dist/
```

## Before publishing

Constants in `src/lib/contacto.ts` (plus `demoUrl`):

| Constant          | What                                                          |
| ----------------- | ------------------------------------------------------------- |
| `contactWhatsApp` | International number without `+` — every CTA becomes a `wa.me` link with a prefilled message |
| `contactEmail`    | Fallback `mailto:` when there is no WhatsApp                  |
| `adminAppUrl`     | Login URL of the admin app once deployed                      |

Each CTA has its own WhatsApp message (`datosHref`, `helloHref`; the `/contacto` form builds its own). «Arrancá con tus datos» and «Contanos de tu club» go to `/contacto` (with `?motivo=fundador` from Fundadores).

`appUrl` (panel) defaults to production; the workflow sets `PUBLIC_APP_URL=https://dev.raketsense.com` for PR previews, so «Probalo gratis» in a preview registers the club in **development**. Every alta link carries `data-alta`: an inline script in `Base.astro` swaps its `ref` for the one the visit came with (`raketsense.com/?ref=instagram`, kept in `sessionStorage`, same format as `origenDelAlta()` in the admin) — so each channel gets its own link.

## Content rules

- Titular de la portada: **«Todo tu club en un solo lugar.»** (5-dic-2026; antes «Inteligencia de negocio para tu club.»). Bajada: gestión integral + «tus clientes reservan desde el celular con un QR». Pie y descripciones: «Gestión integral para clubes de tenis y pádel». La inteligencia es un descubrimiento más abajo (`/funciones#inteligencia`). **Una página por tema (8-dic-2026, el scroll de una sola página era infinito):** la home es corta — portada (pill «Clubes Fundadores · Conocé los beneficios →») → qué es (3 puertas: gestión, App del club, inteligencia) → por qué («Más simple que tu Excel. Más barato que hacerlo a medida») → precio corto → demo → llamado. El detalle vive en su página; cada página interna abre con `Encabezado` y cierra con `Llamado`. Nav: Funciones · App del club · Precios · Fundadores · Nosotros · Demo (sitio aparte); debajo de 1020 px, menú ☰. Contrast with the competition (booking apps): «Las apps de reservas te dicen quién jugó. RaketSense te dice cómo va el club.»
- **AI is positioning, not a feature list.** Say the platform is built on the club's real data and designed to work with AI; do not promise specific AI features until they ship.
- **Bringing in the club's data: «te acompañamos», never «pasanos / nos pasás tus planillas» or «lo cargamos nosotros»** (JP, 8-dic-2026: less invasive). The club is not handing its data over; we walk it through.
- **Tone toward coaches and clients is never accusatory**: coaches refer clubs to us. Talk about growing the academy and keeping collections in order, not «who bills» or «who owes».
- **The price is published (Dec 2026)**, from `src/lib/oferta.ts`, which copies `OFERTA` in `courtside-admin` (`abono.model.ts`): one plan, everything included; mes a mes $ 75.000 (adjusts with inflation), pagando el año $ 750.000 («pagás 10 meses y usás 12»: frozen price, includes the alta con datos, 30-day guarantee); **Clubes Fundadores** (first 10 that pay, for as long as they stay) $ 50.000 / $ 375.000 (the annual is half the list annual), list price struck through. Decided on 9-Dec-2026, annual corrected on 10-Dec-2026. No discount percentages anywhere: amounts in pesos («la mitad» is fine). El Jagüel already holds one Fundador place, so the counter starts at 9. Never write an amount by hand in a page. 14-day trial, no card. No USD. «Menos que dos alquileres de cancha por mes». The Fundadores counter (`[data-cupos]`) comes from `GET {apiUrl}/publico/oferta`; without an answer the text has no number.
- Spanish (rioplatense: "vos", "mostrador", "socio"). Target: clubs in Argentina, 3–20 courts.
- Lead with the answer, then the data — same as the Panel. The mocks are HTML text, not screenshots, so they stay legible on mobile: the hero shows the Reservas grid of **Las Tipas Pádel** (the fictitious demo club; never a real club's name) with the App del club phone beside it on wide screens (at 390 px only the grid, scrolling inside its frame); the Panel mock («Cómo va el club», positive, no debt amounts) lives in `/funciones#inteligencia`.
- The **six questions** section mirrors `docs/strategy/README.md §7` in `courtside-admin`. If the Panel changes, change both.
- No "reservá online" for anyone, no open player signup, no app-store app, no MercadoPago checkout. The App del club section uses an HTML phone mock (text, like the Panel mock), not a screenshot.
- Static pages and fast: no framework JS, only small inline scripts (reveal on scroll, `ref` on alta links, Fundadores counter, form → WhatsApp, Sensei). The form stores nothing: it builds the WhatsApp message.
- The demo link is `demoUrl` in `src/lib/contacto.ts` (guided demo, a separate static site on Cloudflare Pages): `https://demo.raketsense.com` since 13-nov-2026 (the browser frame on the home shows whatever host `demoUrl` has).
- The only free period is the 14-day trial; no «meses gratis», no other discounts.
- «Clubes Semilla» is now **«Clubes Fundadores»** (8-dic-2026); the URL `/club-semilla` stays. No «lista de espera».
- `/terminos` is the terms + privacy page the panel's signup links to. Its prices and days come from `oferta.ts`; legal changes are JP's call.
- **Sensei, the chat (F19b, nov 2026), is `src/components/Sensei.astro`** (included from `Base.astro`): a floating button bottom-right that opens a small chat about the product and always offers «Seguir por WhatsApp» with the first question prefilled.
  - The answers come from the backend in `courtside-admin` (`POST {apiUrl}/publico/consultas`). **What the bot knows and what it must not say (prices other than the published ones, player app, online booking) lives there**, in `apps/backend/src/modules/ia/publico/conocimiento-del-sitio.ts`: it mirrors this site. If the content of the page changes, change that file in the same piece of work.
  - It starts hidden and shows only if `GET {apiUrl}/publico/consultas/estado` answers `{ disponible: true }`. Otherwise (bot off, backend down, old backend) the page keeps the WhatsApp pill of always. With Sensei on screen the pill is hidden (`.con-sensei .wa`): one floating element, never two.
  - `apiUrl` (`src/lib/contacto.ts`) defaults to production; `PUBLIC_API_URL=http://localhost:3100/api npm run dev` points it elsewhere. A PR preview talks to **development** (`dev.raketsense.com`, set by the workflow as `PUBLIC_API_URL`); `master` (raketsense.com) talks to production. Development has the bot on (`IA_BOT_PUBLICO=true` in `ca-courtside-dev`, since 23-nov-2026); production does not yet.
  - Text from the model is written with `textContent`, never as HTML. No framework, no dependency.

## Deploy

Azure Static Web Apps (`swa-courtside-landing`, rg-courtside-prod). The workflow builds with `npm run build` and uploads `dist/`. `PUBLIC_API_URL` is set by the workflow only for PR previews (development); `master` builds without it (production). Custom domain: add it on the Azure resource, then update `adminAppUrl` in `src/lib/contacto.ts`.
