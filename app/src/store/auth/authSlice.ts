import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { iniciarSesion } from "./authThunks";
import type { EstadoSesion, Usuario } from "./types";

type AuthState = {
  usuario: Usuario | null;
  status: EstadoSesion;
  error: string | null;
};

const initialState: AuthState = {
  usuario: null,
  status: "idle",
  error: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    perfilActualizado(state, action: PayloadAction<Usuario>) {
      state.usuario = action.payload;
    },
    logout(state) {
      state.usuario = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(iniciarSesion.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(iniciarSesion.fulfilled, (state, action) => {
        state.status = "idle";
        state.usuario = action.payload;
      })
      .addCase(iniciarSesion.rejected, (state, action) => {
        state.status = "idle";
        state.error = action.payload ?? "No se pudo iniciar sesión";
      });
  },
});

export const { perfilActualizado, logout } = authSlice.actions;
export const authReducer = authSlice.reducer;
