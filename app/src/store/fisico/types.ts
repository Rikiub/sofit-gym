/** Medidas corporales registradas en un control físico. */
export type Medidas = {
  peso_kg: number | null;
  altura_cm: number | null;
  cintura_cm: number | null;
  cadera_cm: number | null;
  pecho_cm: number | null;
  hombros_cm: number | null;
  muslo_cm: number | null;
  pantorrilla_cm: number | null;
};

export type RegistroFisico = Medidas & {
  id_registro: number;
  cedula_usuario: string;
  /** Fecha del control en formato "YYYY-MM-DD". */
  fecha: string;
};
