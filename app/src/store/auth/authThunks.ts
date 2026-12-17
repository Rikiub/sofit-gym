import { createAsyncThunk } from "@reduxjs/toolkit";

import { USUARIOS_MOCK } from "./data";
import type { Credenciales, Usuario } from "./types";

const LATENCIA_SIMULADA_MS = 400;

/**
 * Valida las credenciales contra la lista falsa de usuarios. Al conectar la API
 * real solo cambia el cuerpo de este thunk.
 */
export const iniciarSesion = createAsyncThunk<Usuario, Credenciales, { rejectValue: string }>(
  "auth/iniciarSesion",
  async (credenciales, { rejectWithValue }) => {
    await new Promise((resolve) => setTimeout(resolve, LATENCIA_SIMULADA_MS));

    const correo = credenciales.correo.trim().toLowerCase();
    const encontrado = USUARIOS_MOCK.find(
      (item) =>
        item.usuario.correo.toLowerCase() === correo && item.password === credenciales.password,
    );

    if (!encontrado) return rejectWithValue("Correo o contraseña incorrectos");

    return encontrado.usuario;
  },
);
