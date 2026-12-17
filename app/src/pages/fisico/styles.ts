import { StyleSheet } from "react-native";

import { colors } from "@/theme/colors";

/** Estilos propios de la pantalla de seguimiento físico. */
export const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollContent: {
    padding: 14,
    paddingBottom: 30,
  },

  // Resumen del último control
  imcBadge: {
    backgroundColor: colors.primary,
    color: colors.white,
    fontSize: 12,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
    overflow: "hidden",
  },
  measuresGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 8,
  },
  measureBox: {
    width: "48%",
    backgroundColor: colors.background,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  measureLabel: {
    fontSize: 12,
    color: colors.textMuted,
  },
  measureValue: {
    fontSize: 12,
    fontWeight: "700",
    color: colors.text,
  },

  // Historial
  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: colors.text,
    marginBottom: 10,
  },
  summaryText: {
    fontSize: 12,
    lineHeight: 18,
    color: colors.textMuted,
  },
  actions: {
    flexDirection: "row",
    gap: 6,
  },
  actionButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.background,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyBody: {
    paddingVertical: 6,
  },
  addButton: {
    marginTop: 2,
  },

  // Formulario
  modalBody: {
    flex: 1,
    padding: 0,
  },
  formContent: {
    padding: 16,
    paddingBottom: 20,
  },
  formGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: 12,
  },
  formItem: {
    width: "48%",
  },
  formError: {
    color: colors.danger,
    fontSize: 12,
    fontWeight: "600",
    marginTop: -4,
    marginBottom: 12,
  },
  formActions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },
  flexButton: {
    flex: 1,
  },
});
