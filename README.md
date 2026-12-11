# RaketSense — Landing

Sitio estático de marketing para **RaketSense** (antes Courtside): gestión integral para clubes de tenis y pádel. Presenta el producto y ofrece dos puertas de entrada: **«Probalo gratis»** (el club se registra solo en el panel, 14 días sin tarjeta) y **«Arrancá con tus datos»** (por WhatsApp: el equipo carga el club desde sus planillas). Los primeros 10 clubes que pagan son **Clubes Fundadores** ($ 50.000 por mes, mientras sigan).

## Qué es RaketSense

Una plataforma para **quien administra el club**: reservas, caja, socios, canchas, profesores, academia y torneos en un solo lugar, y un Panel que cada mañana dice cómo viene el mes y qué hay que resolver. Los clientes reservan con la **App del club**: escanean el QR del mostrador o abren el enlace que el club manda por WhatsApp, ponen nombre y celular (sin mail ni contraseña), ven la grilla del día y piden su turno; el club lo confirma desde el mostrador. Lo que entra por WhatsApp o en el mostrador lo carga el staff.

- **Target:** clubes de tenis y pádel de Argentina, 3 a 20 canchas.
- **Modelo:** SaaS multi-tenant (un backend + una base, aislado por `club_id`). Un solo plan, todo incluido: $ 75.000 por mes (se ajusta por inflación) o $ 750.000 por año (pagás 10 meses y usás 12, congelado) (precios en `src/lib/oferta.ts`, copia de `OFERTA` del admin); sin límite de canchas ni socios.
- **Etapa (dic 2026):** lanzamiento con alta sola y Clubes Fundadores.

## Las seis respuestas del Panel

| Pregunta | Fuente |
| --- | --- |
| ¿De dónde viene la plata? | Ingresos por fuente: alquiler, academia, buffet, torneos |
| ¿Cuándo tengo las canchas vacías? | Ocupación por día y hora |
| ¿Gané o perdí este mes? | Ingresos vs egresos con costos reales |
| ¿Quién dejó de venir? | Socios en riesgo |
| ¿Cómo crece la academia? | Alumnos, clases y grupos por profesor, mes a mes |
| ¿Cómo vienen los cobros? | Cuenta corriente por familia, saldos y cobro desde la caja |

## Desarrollo

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # dist/
```

Páginas (dic 2026, una por tema): `/` Inicio, `/funciones`, `/app-del-club`, `/precios`, `/club-semilla` (Clubes Fundadores; `/fundadores` redirige), `/nosotros`, `/contacto`, `/terminos`. La demo es un sitio aparte (`demoUrl`).

Contacto, panel y API: `src/lib/contacto.ts`. Precios: `src/lib/oferta.ts`. Ver `CLAUDE.md` para las reglas de contenido.

## Deploy

Azure Static Web Apps, tier Free, recurso `swa-courtside-landing` en `rg-courtside-prod` (mismo grupo que la API). El Action `.github/workflows/azure-static-web-apps.yml` publica en cada push a `master`; necesita el secret `AZURE_STATIC_WEB_APPS_API_TOKEN`. Dominio propio: `raketsense.com` y `www.raketsense.com` (DNS en Cloudflare, sin proxy; validados desde el recurso en Azure). `adminAppUrl` apunta a `https://app.raketsense.com/login`.
