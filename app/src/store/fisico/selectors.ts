import type { RootState } from "@/store";

export const selectRegistrosFisicos = (state: RootState) => state.fisico.registros;
