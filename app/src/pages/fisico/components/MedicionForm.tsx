import { ScrollView, Text, View } from "react-native";
import { Controller, useForm } from "react-hook-form";

import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import type { RegistroFisico } from "@/store/fisico/types";

import { esFechaValida, MEDIDAS } from "../medidas";
import { styles } from "../styles";
import type { FisicoFormValues } from "../types";

type MedicionFormProps = {
  registro: RegistroFisico | null;
  onGuardar: (valores: FisicoFormValues) => void;
  onCancelar: () => void;
};

function getTodayStr() {
  return new Date().toISOString().slice(0, 10);
}

function valoresIniciales(registro: RegistroFisico | null): FisicoFormValues {
  return {
    fecha: registro?.fecha ?? getTodayStr(),
    ...Object.fromEntries(
      MEDIDAS.map(({ key }) => [key, registro?.[key] != null ? String(registro[key]) : ""]),
    ),
  } as FisicoFormValues;
}

/** Formulario de una medición, usado en modo creación y edición. */
export function MedicionForm({ registro, onGuardar, onCancelar }: MedicionFormProps) {
  const {
    control,
    handleSubmit,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<FisicoFormValues>({
    defaultValues: valoresIniciales(registro),
    mode: "onBlur",
    reValidateMode: "onChange",
  });

  const onSubmit = handleSubmit((valores) => {
    const tieneMedidas = MEDIDAS.some(({ key }) => valores[key].trim() !== "");
    if (!tieneMedidas) {
      setError("root", { message: "Registra al menos una medida." });
      return;
    }

    onGuardar(valores);
  });

  return (
    <ScrollView contentContainerStyle={styles.formContent} keyboardShouldPersistTaps="handled">
      <Controller
        control={control}
        name="fecha"
        rules={{
          required: "La fecha es obligatoria",
          validate: (valor) => esFechaValida(valor) || "Formato AAAA-MM-DD",
        }}
        render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
          <Input
            label="FECHA (AAAA-MM-DD)"
            value={value}
            onChangeText={onChange}
            onBlur={onBlur}
            error={error?.message}
            placeholder={getTodayStr()}
            keyboardType="numbers-and-punctuation"
            containerStyle={{ marginBottom: 14 }}
          />
        )}
      />

      <View style={styles.formGrid}>
        {MEDIDAS.map(({ key, label, unit, placeholder }) => (
          <View key={key} style={styles.formItem}>
            <Controller
              control={control}
              name={key}
              rules={{
                validate: (valor) =>
                  valor.trim() === "" ||
                  (!Number.isNaN(Number(valor.replace(",", "."))) &&
                    Number(valor.replace(",", ".")) > 0) ||
                  "Número inválido",
              }}
              render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
                <Input
                  label={`${label.toUpperCase()} (${unit})`}
                  value={value}
                  onChangeText={(texto) => {
                    clearErrors("root");
                    onChange(texto);
                  }}
                  onBlur={onBlur}
                  error={error?.message}
                  placeholder={placeholder}
                  keyboardType="decimal-pad"
                />
              )}
            />
          </View>
        ))}
      </View>

      {errors.root?.message ? <Text style={styles.formError}>{errors.root.message}</Text> : null}

      <View style={styles.formActions}>
        <Button
          label={registro ? "Guardar cambios" : "Guardar"}
          icon="save"
          onPress={onSubmit}
          style={styles.flexButton}
        />
        <Button
          label="Cancelar"
          variant="secondary"
          onPress={onCancelar}
          style={styles.flexButton}
        />
      </View>
    </ScrollView>
  );
}
