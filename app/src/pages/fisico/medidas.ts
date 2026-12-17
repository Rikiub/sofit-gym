import type { Medidas } from "@/store/fisico/types";

export type MedidaKey = keyof Medidas;

export type MedidaMeta = {
  key: MedidaKey;
  label: string;
  unit: string;
  placeholder: string;
};

/** Medidas que se muestran y editan, en el orden de la interfaz. */
export const MEDIDAS: MedidaMeta[] = [
  { key: "peso_kg", label: "Peso", unit: "kg", placeholder: "74.5" },
  { key: "altura_cm", label: "Altura", unit: "cm", placeholder: "175" },
  { key: "cintura_cm", label: "Cintura", unit: "cm", placeholder: "80" },
  { key: "cadera_cm", label: "Cadera", unit: "cm", placeholder: "95" },
  { key: "pecho_cm", label: "Pecho", unit: "cm", placeholder: "100" },
  { key: "hombros_cm", label: "Hombros", unit: "cm", placeholder: "115" },
  { key: "muslo_cm", label: "Muslo", unit: "cm", placeholder: "56" },
  { key: "pantorrilla_cm", label: "Pantorrilla", unit: "cm", placeholder: "37" },
];

/** Índice de masa corporal redondeado a un decimal. */
export function calcularIMC(peso: number | null, alturaCm: number | null): number | null {
  if (!peso || !alturaCm) return null;

  const alturaM = alturaCm / 100;
  return Number((peso / (alturaM * alturaM)).toFixed(1));
}

export function formatearMedida(valor: number | null, unit: string): string {
  return valor != null ? `${valor} ${unit}` : "—";
}

/** Convierte el texto del formulario en número (acepta coma decimal). */
export function parseMedida(valor: string): number | null {
  const limpio = valor.trim().replace(",", ".");
  if (!limpio) return null;

  const numero = Number(limpio);
  return Number.isFinite(numero) ? Number(numero.toFixed(2)) : null;
}

export function esFechaValida(fecha: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) return false;
  return !Number.isNaN(Date.parse(fecha));
}

/** "2026-11-15" → "15/11/2026". */
export function fechaLegible(fecha: string): string {
  const [anio, mes, dia] = fecha.split("-");
  return anio && mes && dia ? `${dia}/${mes}/${anio}` : fecha;
}
