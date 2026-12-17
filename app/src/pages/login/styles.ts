import { StyleSheet } from "react-native";

import { colors } from "@/theme/colors";

export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  brand: {
    alignItems: "center",
    marginBottom: 22,
  },
  brandIcon: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: colors.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    elevation: 3,
  },
  brandName: {
    fontSize: 22,
    fontWeight: "800",
    color: colors.text,
    letterSpacing: 1,
  },
  brandTagline: {
    fontSize: 13,
    color: colors.textMuted,
    marginTop: 4,
  },
  spacedField: {
    marginBottom: 12,
  },
  rootError: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: "600",
    marginBottom: 10,
  },
  submit: {
    marginTop: 4,
  },
  demoText: {
    fontSize: 12,
    color: colors.textMuted,
    fontWeight: "600",
  },
});
