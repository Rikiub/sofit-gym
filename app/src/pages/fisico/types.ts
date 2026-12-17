import type { MedidaKey } from "./medidas";

/** Valores del formulario: cada medida se edita como texto. */
export type FisicoFormValues = Record<MedidaKey, string> & {
  fecha: string;
};
