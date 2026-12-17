import { useForm } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { iniciarSesion } from "@/store/auth/authThunks";
import { selectAuthStatus } from "@/store/auth/selectors";
import type { Credenciales } from "@/store/auth/types";

export function useLogin() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectAuthStatus);

  const { control, handleSubmit, setError, formState } = useForm<Credenciales>({
    defaultValues: { correo: "", password: "" },
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = handleSubmit(async (valores) => {
    try {
      await dispatch(iniciarSesion(valores)).unwrap();
    } catch (error) {
      setError("root", {
        message: typeof error === "string" ? error : "No se pudo iniciar sesión",
      });
    }
  });

  return {
    control,
    onSubmit,
    cargando: status === "loading",
    errorGeneral: formState.errors.root?.message,
  };
}
