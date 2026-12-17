import { useCallback } from "react";

import { logout, perfilActualizado } from "@/store/auth/authSlice";
import { selectUsuario } from "@/store/auth/selectors";
import type { Usuario } from "@/store/auth/types";
import { useAppDispatch, useAppSelector } from "@/store/hooks";

import type { PerfilFormValues } from "./types";

/**
 * Perfil del usuario autenticado: lectura y guardado pasan por el store
 * global. La cédula es la identidad y no se edita.
 */
export function usePerfil() {
  const perfil = useAppSelector(selectUsuario);
  const dispatch = useAppDispatch();

  const guardarPerfil = useCallback(
    (valores: PerfilFormValues): Usuario => {
      const normalizado: Usuario = {
        ...valores,
        nombre: valores.nombre.trim(),
        correo: valores.correo.trim().toLowerCase(),
        celular: valores.celular.trim(),
        direccion: valores.direccion.trim(),
      };

      dispatch(perfilActualizado(normalizado));
      return normalizado;
    },
    [dispatch],
  );

  const cerrarSesion = useCallback(() => {
    dispatch(logout());
  }, [dispatch]);

  return { perfil, guardarPerfil, cerrarSesion };
}
