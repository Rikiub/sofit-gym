import type { RootState } from "@/store";

export const selectUsuario = (state: RootState) => state.auth.usuario;

export const selectAutenticado = (state: RootState) => state.auth.usuario !== null;

export const selectAuthStatus = (state: RootState) => state.auth.status;
