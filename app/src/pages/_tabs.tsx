import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { FontAwesome5 } from "@expo/vector-icons";

import { AppTabBar } from "@/components/ui/AppTabBar";
import { AsistenciasScreen } from "@/pages/asistencias";
import { FisicoScreen } from "@/pages/fisico";
import { ProfileScreen } from "@/pages/perfil";
import { CerrarSesionButton } from "@/pages/perfil/CerrarSesionButton";

export const AppTabs = createBottomTabNavigator({
  initialRouteName: "Asistencias",
  tabBar: (props) => <AppTabBar {...props} />,
  screenOptions: {
    tabBarHideOnKeyboard: true,
    headerRight: () => <CerrarSesionButton />,
  },
  screens: {
    Asistencias: {
      screen: AsistenciasScreen,
      options: {
        tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="clipboard-list" size={size} color={color} />
        ),
      },
    },
    Fisico: {
      screen: FisicoScreen,
      options: {
        tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="chart-line" size={size} color={color} />
        ),
      },
    },
    Perfil: {
      screen: ProfileScreen,
      options: {
        tabBarIcon: ({ color, size }) => (
          <FontAwesome5 name="user" size={size} color={color} />
        ),
      },
    },
  },
});
