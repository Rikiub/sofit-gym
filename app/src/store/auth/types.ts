export type Rol = "miembro" | "entrenador";

export type Usuario = {
  cedula: string;
  nombre: string;
  correo: string;
  celular: string;
  direccion: string;
  rol: Rol;
};

/** Credenciales del formulario de acceso. */
export type Credenciales = {
  correo: string;
  password: string;
};

export type EstadoSesion = "idle" | "loading";
