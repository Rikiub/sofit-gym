export const NOMBRE_MIN_LENGTH = 3;
export const DIRECCION_MAX_LENGTH = 120;
export const PASSWORD_MIN_LENGTH = 6;

/** Correo simple: algo@dominio.ext */
export const CORREO_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Celular/fijo venezolano: 0414-1234567 u 04141234567 */
export const CELULAR_PATTERN = /^0\d{3}-?\d{7}$/;
