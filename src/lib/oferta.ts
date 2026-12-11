// ── La oferta publicada ────────────────────────────────────────────────────
// Copia de `OFERTA` en courtside-admin
// (`libs/shared/types/src/lib/models/abono.model.ts`), que es la que cobra el
// panel y la que conoce Sensei. Si cambia allá, cambia acá en el mismo trabajo.
export const OFERTA = {
  diasDePrueba: 14,
  cuposFundador: 10,
  /** Días de garantía del plan anual: si no sirve, se devuelve todo. */
  diasDeGarantia: 30,
  /** Mes a mes se ajusta por inflación. Pagando el año (10-dic-2026): pagás 10 meses y usás 12, con precio congelado. */
  lista: { mensual: 75_000, anual: 750_000 },
  /** Los primeros clubes que pagan, mientras sigan. El anual es la mitad del anual de lista. */
  fundador: { mensual: 50_000, anual: 375_000 },
  /** Meses que se pagan pagando el año (se usan 12). */
  mesesQueSePaganEnElAnual: 10,
} as const;

/** «$ 75.000», como `plataEnPesos()` del panel. */
export const pesos = (n: number) => `$ ${Math.round(n).toLocaleString('es-AR')}`;
