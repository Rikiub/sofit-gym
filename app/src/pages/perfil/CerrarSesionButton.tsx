import { StyleSheet, TouchableOpacity } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { logout } from "@/store/auth/authSlice";
import { useAppDispatch } from "@/store/hooks";
import { colors } from "@/theme/colors";

/**
 * Acción de cerrar sesión en el header derecho de la pestaña Perfil.
 * El estado de sesión vive en el store, así que no necesita props.
 */
export function CerrarSesionButton() {
  const dispatch = useAppDispatch();

  return (
    <TouchableOpacity
      onPress={() => dispatch(logout())}
      style={styles.button}
      accessibilityRole="button"
      accessibilityLabel="Cerrar sesión"
      hitSlop={8}
    >
      <FontAwesome5 name="sign-out-alt" size={18} color={colors.primary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
});
