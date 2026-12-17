import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

import { REGISTROS_FISICOS_MOCK } from "./data";
import type { RegistroFisico } from "./types";

type RegistroInput = Omit<RegistroFisico, "id_registro" | "cedula_usuario">;

type FisicoState = {
  siguienteId: number;
  registros: RegistroFisico[];
};

const initialState: FisicoState = {
  siguienteId: 100,
  registros: REGISTROS_FISICOS_MOCK,
};

const fisicoSlice = createSlice({
  name: "fisico",
  initialState,
  reducers: {
    registroAgregado(state, action: PayloadAction<Omit<RegistroFisico, "id_registro">>) {
      state.registros.unshift({ ...action.payload, id_registro: state.siguienteId++ });
    },
    registroActualizado(state, action: PayloadAction<RegistroInput & { id_registro: number }>) {
      const indice = state.registros.findIndex(
        (registro) => registro.id_registro === action.payload.id_registro,
      );
      if (indice === -1) return;

      state.registros[indice] = { ...state.registros[indice], ...action.payload };
    },
    registroEliminado(state, action: PayloadAction<number>) {
      state.registros = state.registros.filter(
        (registro) => registro.id_registro !== action.payload,
      );
    },
  },
});

export const { registroAgregado, registroActualizado, registroEliminado } = fisicoSlice.actions;
export const fisicoReducer = fisicoSlice.reducer;
