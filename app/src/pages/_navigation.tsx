import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { Layout } from "@/pages/_layout";
import { AppTabs } from "@/pages/_tabs";
import { LoginScreen } from "@/pages/login";
import { useAppSelector } from "@/store/hooks";
import { selectAutenticado } from "@/store/auth/selectors";

const useIsLoggedIn = () => useAppSelector(selectAutenticado);
const useIsLoggedOut = () => !useAppSelector(selectAutenticado);

/**
 * Raíz de la navegación: la sesión del store decide si se muestra el login o
 * las pestañas de la app.
 */
const RootStack = createNativeStackNavigator({
  layout: Layout,
  screenOptions: { headerShown: false },
  groups: {
    Sesion: {
      if: useIsLoggedIn,
      screens: { App: AppTabs },
    },
    Invitado: {
      if: useIsLoggedOut,
      screens: { Login: LoginScreen },
    },
  },
});

export const Navigation = createStaticNavigation(RootStack);
