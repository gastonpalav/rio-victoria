export type Level = "normal" | "alerta" | "evacuacion" | "sin-umbral";
export type Trend = "crece" | "baja" | "estable";

export function levelOf(heightM: number, alertM: number | null, evacuationM: number | null): Level {
  if (alertM === null || evacuationM === null) return "sin-umbral";
  if (heightM >= evacuationM) return "evacuacion";
  if (heightM >= alertM) return "alerta";
  return "normal";
}

/** La tendencia compara con la lectura de hace 24 h; si hay un hueco, con la última anterior, hasta 72 h. */
export const TREND_WINDOW_H = 24;
export const TREND_MAX_GAP_H = 72;

/** Menos de 2 cm es "estable". Se cuenta en centímetros enteros: 5,43 − 5,41 en float da 0,0199…. */
export function trendOf(heightM: number, refHeightM: number | null): Trend {
  if (refHeightM === null) return "estable";
  const cm = Math.round((heightM - refHeightM) * 100);
  if (Math.abs(cm) < 2) return "estable";
  return cm > 0 ? "crece" : "baja";
}

const DEFAULT_PERIOD_HOURS = 12;

/** Un dato está viejo si pasó más de 3 veces el período de reporte del puerto (mínimo 6 h). */
export function staleness(ts: Date, periodHours: number | null, now: Date) {
  const limitHours = Math.max(3 * (periodHours ?? DEFAULT_PERIOD_HOURS), 6);
  const ageMs = now.getTime() - ts.getTime();
  return { stale: ageMs > limitHours * 3600_000, ageMs, limitHours };
}

/** Positivo = falta para llegar; negativo = ya se pasó. */
export function thresholdsProgress(heightM: number, alertM: number, evacuationM: number) {
  return { toAlertM: alertM - heightM, toEvacuationM: evacuationM - heightM };
}

type RiverStation = { river: string; riverOrder: number; hidden: boolean };

export function upstreamOf<T extends RiverStation>(station: T, all: T[], n = 3): T[] {
  return all
    .filter((s) => !s.hidden && s.river === station.river && s.riverOrder < station.riverOrder)
    .sort((a, b) => b.riverOrder - a.riverOrder)
    .slice(0, n);
}
