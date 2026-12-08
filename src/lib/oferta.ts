// ── La oferta publicada ────────────────────────────────────────────────────
// Copia de `OFERTA` en courtside-admin
// (`libs/shared/types/src/lib/models/abono.model.ts`), que es la que cobra el
// panel y la que conoce Sensei. Si cambia allá, cambia acá en el mismo trabajo.
export const OFERTA = {
  diasDePrueba: 14,
  cuposFundador: 10,
  /** Días de garantía del plan anual: si no sirve, se devuelve todo. */
  diasDeGarantia: 30,
  lista: { mensual: 75_000, anual: 720_000 },
  /** Los primeros clubes que pagan, durante su primer año. */
  fundador: { mensual: 37_500, anual: 360_000 },
} as const;

/** «$ 75.000», como `plataEnPesos()` del panel. */
export const pesos = (n: number) => `$ ${Math.round(n).toLocaleString('es-AR')}`;

/** Lo que sale por mes pagando el año. */
export const porMes = (anual: number) => pesos(anual / 12);
