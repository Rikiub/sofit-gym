import { KeyboardAvoidingView, Platform, ScrollView, Text, View } from "react-native";
import { Controller } from "react-hook-form";
import { FontAwesome5 } from "@expo/vector-icons";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { CORREO_PATTERN, PASSWORD_MIN_LENGTH } from "@/lib/validators";
import { DEMO_CREDENCIALES } from "@/store/auth/data";
import { colors } from "@/theme/colors";

import { styles } from "./styles";
import { useLogin } from "./useLogin";

export function LoginScreen() {
  const { control, onSubmit, cargando, errorGeneral } = useLogin();

  return (
    <KeyboardAvoidingView
      style={styles.screen}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.brand}>
          <View style={styles.brandIcon}>
            <FontAwesome5 name="dumbbell" size={26} color={colors.white} />
          </View>
          <Text style={styles.brandName}>SOFIT GYM</Text>
          <Text style={styles.brandTagline}>Acceso de miembros</Text>
        </View>

        <Card icon="sign-in-alt" title="Iniciar sesión">
          <Controller
            control={control}
            name="correo"
            rules={{
              required: "El correo es obligatorio",
              pattern: {
                value: CORREO_PATTERN,
                message: "Ingrese un correo válido (ej: nombre@dominio.com)",
              },
            }}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <Input
                label="CORREO"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={error?.message}
                placeholder="nombre@dominio.com"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="email"
                containerStyle={styles.spacedField}
              />
            )}
          />

          <Controller
            control={control}
            name="password"
            rules={{
              required: "La contraseña es obligatoria",
              minLength: {
                value: PASSWORD_MIN_LENGTH,
                message: `Mínimo ${PASSWORD_MIN_LENGTH} caracteres`,
              },
            }}
            render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
              <Input
                label="CONTRASEÑA"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={error?.message}
                placeholder="••••••"
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
                autoComplete="password"
                containerStyle={styles.spacedField}
              />
            )}
          />

          {errorGeneral ? <Text style={styles.rootError}>{errorGeneral}</Text> : null}

          <Button
            label="Entrar"
            icon="sign-in-alt"
            onPress={onSubmit}
            loading={cargando}
            style={styles.submit}
          />
        </Card>

        <Card icon="info-circle" title="Usuarios de prueba">
          <Text style={styles.demoText}>Correo: {DEMO_CREDENCIALES.correo}</Text>
          <Text style={styles.demoText}>Contraseña: {DEMO_CREDENCIALES.password}</Text>
        </Card>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
