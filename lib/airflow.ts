/** 1 CFM = 1.699 m³/h */
export const CFM_TO_M3H = 1.699

/** Round to sensible numbers: nearest 10 below 10,000, nearest 100 from 10,000 up. */
export function roundAirflow(value: number): number {
  if (Math.abs(value) < 10000) return Math.round(value / 10) * 10
  return Math.round(value / 100) * 100
}

export function cfmToM3h(cfm: number): number {
  return roundAirflow(cfm * CFM_TO_M3H)
}

export function m3hToCfm(m3h: number): number {
  return roundAirflow(m3h / CFM_TO_M3H)
}

/** Indian digit grouping, e.g. 339800 -> "3,39,800". */
export function formatIN(n: number): string {
  return n.toLocaleString("en-IN")
}

export type Range = number | [number, number]

export interface AirflowSource {
  cfm?: Range
  m3h?: Range
}

function fmtRange(r: Range, unit: string): string {
  return Array.isArray(r) ? `${formatIN(r[0])} – ${formatIN(r[1])} ${unit}` : `${formatIN(r)} ${unit}`
}

function mapRange(r: Range, fn: (n: number) => number): Range {
  return Array.isArray(r) ? [fn(r[0]), fn(r[1])] : fn(r)
}

/**
 * Airflow text with m³/h first and CFM in brackets.
 * The source value is kept exact; the converted value is rounded.
 */
export function formatAirflow({ cfm, m3h }: AirflowSource): string {
  if (m3h !== undefined) {
    return `${fmtRange(m3h, "m³/h")} (${fmtRange(mapRange(m3h, m3hToCfm), "CFM")})`
  }
  if (cfm !== undefined) {
    return `${fmtRange(mapRange(cfm, cfmToM3h), "m³/h")} (${fmtRange(cfm, "CFM")})`
  }
  return ""
}
