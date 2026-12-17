import type { RegistroFisico } from "./types";

/**
 * Controles de prueba para los usuarios falsos del store de sesión.
 * Las cédulas coinciden con `USUARIOS_MOCK`; un usuario sin registros muestra
 * el estado vacío.
 */
export const REGISTROS_FISICOS_MOCK: RegistroFisico[] = [
  {
    id_registro: 20,
    cedula_usuario: "V-28456123",
    fecha: "2026-11-15",
    peso_kg: 76.4,
    altura_cm: 178,
    cintura_cm: 81.5,
    cadera_cm: 96,
    pecho_cm: 102,
    hombros_cm: 118,
    muslo_cm: 58.5,
    pantorrilla_cm: 38,
  },
  {
    id_registro: 21,
    cedula_usuario: "V-28456123",
    fecha: "2026-10-18",
    peso_kg: 78.9,
    altura_cm: 178,
    cintura_cm: 84,
    cadera_cm: 97,
    pecho_cm: 101,
    hombros_cm: 117,
    muslo_cm: 59,
    pantorrilla_cm: 38.5,
  },
  {
    id_registro: 37,
    cedula_usuario: "V-19784205",
    fecha: "2026-11-10",
    peso_kg: 61.2,
    altura_cm: 165,
    cintura_cm: 68,
    cadera_cm: 95,
    pecho_cm: 88,
    hombros_cm: 98,
    muslo_cm: 54,
    pantorrilla_cm: 35,
  },
];
