// ── La oferta publicada ────────────────────────────────────────────────────
// Copia de `OFERTA` en courtside-admin
// (`libs/shared/types/src/lib/models/abono.model.ts`), que es la que cobra el
// panel y la que conoce Sensei. Si cambia allá, cambia acá en el mismo trabajo.
export const OFERTA = {
  diasDePrueba: 14,
  cuposFundador: 10,
  /** Días de garantía del plan anual: si no sirve, se devuelve todo. */
  diasDeGarantia: 30,
  /** Mes a mes se ajusta por inflación; el anual son 12 meses sin descuento, con precio congelado (9-dic-2026). */
  lista: { mensual: 75_000, anual: 900_000 },
  /** Los primeros clubes que pagan, mientras sigan. */
  fundador: { mensual: 50_000, anual: 600_000 },
} as const;

/** «$ 75.000», como `plataEnPesos()` del panel. */
export const pesos = (n: number) => `$ ${Math.round(n).toLocaleString('es-AR')}`;
