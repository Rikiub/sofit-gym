import { useCallback, useMemo } from "react";

import { selectUsuario } from "@/store/auth/selectors";
import {
  registroActualizado,
  registroAgregado,
  registroEliminado,
} from "@/store/fisico/fisicoSlice";
import { selectRegistrosFisicos } from "@/store/fisico/selectors";
import type { Medidas } from "@/store/fisico/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

import { MEDIDAS, parseMedida } from "./medidas";
import type { FisicoFormValues } from "./types";

function medidasDesdeFormulario(valores: FisicoFormValues): Medidas {
  return Object.fromEntries(MEDIDAS.map(({ key }) => [key, parseMedida(valores[key])])) as Medidas;
}

/**
 * Seguimiento físico del usuario autenticado. Cada control pertenece a la
 * cédula de la sesión, así que no hay selector de clientes: el miembro solo ve
 * y edita sus propias mediciones.
 */
export function useFisico() {
  const usuario = useAppSelector(selectUsuario);
  const registros = useAppSelector(selectRegistrosFisicos);
  const dispatch = useAppDispatch();

  const historial = useMemo(() => {
    if (!usuario) return [];

    return registros
      .filter((registro) => registro.cedula_usuario === usuario.cedula)
      .sort((a, b) => b.fecha.localeCompare(a.fecha));
  }, [registros, usuario]);

  const agregar = useCallback(
    (valores: FisicoFormValues) => {
      if (!usuario) return;

      dispatch(
        registroAgregado({
          cedula_usuario: usuario.cedula,
          fecha: valores.fecha.trim(),
          ...medidasDesdeFormulario(valores),
        }),
      );
    },
    [dispatch, usuario],
  );

  const actualizar = useCallback(
    (idRegistro: number, valores: FisicoFormValues) => {
      dispatch(
        registroActualizado({
          id_registro: idRegistro,
          fecha: valores.fecha.trim(),
          ...medidasDesdeFormulario(valores),
        }),
      );
    },
    [dispatch],
  );

  const eliminar = useCallback(
    (idRegistro: number) => {
      dispatch(registroEliminado(idRegistro));
    },
    [dispatch],
  );

  return {
    historial,
    ultimo: historial[0] ?? null,
    agregar,
    actualizar,
    eliminar,
  };
}
