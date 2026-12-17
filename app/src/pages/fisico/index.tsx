import { useEffect, useState } from "react";
import { ScrollView, Text, TouchableOpacity, View } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";

import { AppModal } from "@/components/ui/AppModal";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Toast } from "@/components/ui/Toast";
import type { RegistroFisico } from "@/store/fisico/types";
import { colors } from "@/theme/colors";

import { MedicionForm } from "./components/MedicionForm";
import { calcularIMC, fechaLegible, formatearMedida, MEDIDAS } from "./medidas";
import { styles } from "./styles";
import type { FisicoFormValues } from "./types";
import { useFisico } from "./useFisico";

type Formulario = {
  visible: boolean;
  registro: RegistroFisico | null;
};

const FORMULARIO_CERRADO: Formulario = { visible: false, registro: null };

export function FisicoScreen() {
  const { historial, ultimo, agregar, actualizar, eliminar } = useFisico();
  const [formulario, setFormulario] = useState<Formulario>(FORMULARIO_CERRADO);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;

    const timeout = setTimeout(() => setToastMessage(null), 3000);
    return () => clearTimeout(timeout);
  }, [toastMessage]);

  const imc = ultimo ? calcularIMC(ultimo.peso_kg, ultimo.altura_cm) : null;

  const abrirFormulario = (registro: RegistroFisico | null) => {
    setFormulario({ visible: true, registro });
  };

  const cerrarFormulario = () => setFormulario(FORMULARIO_CERRADO);

  const guardar = (valores: FisicoFormValues) => {
    if (formulario.registro) {
      actualizar(formulario.registro.id_registro, valores);
      setToastMessage("Medición actualizada");
    } else {
      agregar(valores);
      setToastMessage("Medición registrada");
    }

    cerrarFormulario();
  };

  const borrar = (idRegistro: number) => {
    eliminar(idRegistro);
    setToastMessage("Medición eliminada");
  };

  return (
    <View style={styles.screen}>
      <Toast visible={Boolean(toastMessage)} message={toastMessage ?? ""} type="success" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {ultimo ? (
          <Card
            icon="weight"
            title="Último control"
            headerRight={<Text style={styles.imcBadge}>IMC {imc ?? "—"}</Text>}
          >
            <Text style={styles.summaryText}>Registrado el {fechaLegible(ultimo.fecha)}</Text>
            <View style={styles.measuresGrid}>
              {MEDIDAS.map(({ key, label, unit }) => (
                <View key={key} style={styles.measureBox}>
                  <Text style={styles.measureLabel}>{label}</Text>
                  <Text style={styles.measureValue}>{formatearMedida(ultimo[key], unit)}</Text>
                </View>
              ))}
            </View>
          </Card>
        ) : (
          <Card icon="weight" title="Último control">
            <View style={styles.emptyBody}>
              <EmptyState message="Aún no tienes mediciones registradas." />
            </View>
          </Card>
        )}

        <Text style={styles.sectionTitle}>Historial ({historial.length})</Text>

        {historial.map((registro) => (
          <Card
            key={registro.id_registro}
            icon="calendar-day"
            title={fechaLegible(registro.fecha)}
            headerRight={
              <View style={styles.actions}>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => abrirFormulario(registro)}
                  accessibilityRole="button"
                  accessibilityLabel={`Editar medición del ${fechaLegible(registro.fecha)}`}
                >
                  <FontAwesome5 name="pen" size={13} color={colors.primary} />
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.actionButton}
                  onPress={() => borrar(registro.id_registro)}
                  accessibilityRole="button"
                  accessibilityLabel={`Eliminar medición del ${fechaLegible(registro.fecha)}`}
                >
                  <FontAwesome5 name="trash" size={13} color={colors.danger} />
                </TouchableOpacity>
              </View>
            }
          >
            <Text style={styles.summaryText}>
              {MEDIDAS.filter(({ key }) => registro[key] != null)
                .map(({ key, label, unit }) => `${label}: ${registro[key]} ${unit}`)
                .join(" · ")}
            </Text>
          </Card>
        ))}

        <Button
          label="Nueva medición"
          icon="plus"
          onPress={() => abrirFormulario(null)}
          style={styles.addButton}
        />
      </ScrollView>

      <AppModal
        visible={formulario.visible}
        title={formulario.registro ? "Editar medición" : "Nueva medición"}
        onClose={cerrarFormulario}
        bodyStyle={styles.modalBody}
      >
        {formulario.visible && (
          <MedicionForm
            registro={formulario.registro}
            onGuardar={guardar}
            onCancelar={cerrarFormulario}
          />
        )}
      </AppModal>
    </View>
  );
}
