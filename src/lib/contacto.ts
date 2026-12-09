// ── Contacto y destinos ────────────────────────────────────────────────────
// Dos entradas: «Probalo gratis» (el club se registra solo en el panel, 14 días
// de prueba) y «Arrancá con tus datos» (nos escribe y lo acompañamos a arrancar).
//   contactWhatsApp: número en formato internacional sin "+"
//   contactEmail:    casilla del proyecto en el dominio propio
//   appUrl:          el panel. Por defecto producción; la vista previa de un PR
//                    usa desarrollo (`PUBLIC_APP_URL`, lo pone el workflow)
//   demoUrl:         demo guiada (recorrido de 7 pasos, sin registrarse)
//   apiUrl:          backend que responde a Sensei y al contador de Fundadores
export const contactWhatsApp = '5491165916614';
export const contactEmail = 'contacto@raketsense.com';
export const appUrl: string = (
  import.meta.env.PUBLIC_APP_URL || 'https://app.raketsense.com'
).replace(/\/$/, '');
export const adminAppUrl = `${appUrl}/login`;
/**
 * Registro del club en el panel. `ref` dice de dónde vino (lo guarda el club
 * en `settings.origen`): `web` por defecto; si la landing se abrió con
 * `?ref=instagram`, el script de `Base.astro` lo cambia en cada botón
 * marcado con `data-alta`.
 */
export const altaUrl = `${appUrl}/register?ref=web`;
export const demoUrl = 'https://demo.raketsense.com';
export const terminosUrl = '/terminos';
// Sensei (el chat) y el contador de lugares le preguntan a este backend. Por
// defecto, producción; para probar contra otro,
// `PUBLIC_API_URL=http://localhost:3100/api npm run dev`.
export const apiUrl: string =
  import.meta.env.PUBLIC_API_URL || 'https://app.raketsense.com/api';

// Cada CTA abre WhatsApp con su propio mensaje; sin WhatsApp, mail; sin nada,
// la página de Clubes Fundadores.
export const contactHref = (message: string, subject: string) =>
  contactWhatsApp
    ? `https://wa.me/${contactWhatsApp}?text=${encodeURIComponent(message)}`
    : contactEmail
      ? `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}`
      : '/club-semilla';

export const datosHref = contactHref(
  'Hola, tengo un club y quiero arrancar RaketSense con mis datos. Hoy los tengo en: ',
  'Arrancar RaketSense con mis datos',
);
export const helloHref = contactHref(
  'Hola, vi la página de RaketSense y quiero hacer una consulta.',
  'Consulta sobre RaketSense',
);
