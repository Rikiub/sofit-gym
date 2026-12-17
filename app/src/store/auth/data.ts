import type { Usuario } from "./types";

export type UsuarioMock = {
  usuario: Usuario;
  password: string;
};

export const DEMO_CREDENCIALES = {
  correo: "carlos.mendoza@gmail.com",
  password: "sofit123",
};

/** Lista falsa de usuarios: no hay backend todavía. */
export const USUARIOS_MOCK: UsuarioMock[] = [
  {
    usuario: {
      cedula: "V-28456123",
      nombre: "Carlos Mendoza",
      correo: DEMO_CREDENCIALES.correo,
      celular: "0414-1234567",
      direccion: "Av. Bolívar, Torre Centro, Caracas",
      rol: "miembro",
    },
    password: DEMO_CREDENCIALES.password,
  },
  {
    usuario: {
      cedula: "V-19784205",
      nombre: "Ana Torres",
      correo: "ana.torres@sofitgym.com",
      celular: "0424-7654321",
      direccion: "Calle Sucre, Res. Los Pinos, Caracas",
      rol: "entrenador",
    },
    password: "ana12345",
  },
  {
    usuario: {
      cedula: "V-30114678",
      nombre: "Luis Pérez",
      correo: "luis.perez@sofitgym.com",
      celular: "0412-3456789",
      direccion: "Av. Libertador, Edif. Aurora, Caracas",
      rol: "miembro",
    },
    password: "luis1234",
  },
];
