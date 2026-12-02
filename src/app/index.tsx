import { useState } from "react";
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function Index() {
  const [user, setUser] = useState("");
  const [password, setPassword] = useState("");

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>Wa<Text style={styles.logoHighlight}>Track</Text></Text>
        <Text style={styles.subtitle}>Seu universo de séries e animes.</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.title}>Bem-vindo de volta!</Text>
        <Text style={styles.description}>
          Entre na sua conta para continuar acompanhando seus títulos.
        </Text>

        <Text style={styles.label}>Usuário</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu usuário"
          placeholderTextColor="#6B7280"
          value={user}
          onChangeText={setUser}
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite sua senha"
          placeholderTextColor="#6B7280"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.forgotPassword}>
          <Text style={styles.forgotText}>Esqueceu sua senha?</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Entrar</Text>
        </TouchableOpacity>

        <View style={styles.registerContainer}>
          <Text style={styles.registerText}>Ainda não possui uma conta? </Text>
          
          <TouchableOpacity>
            <Text style={styles.registerLink}>Cadastre-se</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#111827",
    justifyContent: "center",
    paddingHorizontal: 28,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 55,
  },

  logo: {
    color: "#FFFFFF",
    fontSize: 42,
    fontWeight: "bold",
    letterSpacing: -1.5,
  },

  logoHighlight: {
    color: "#8B5CF6",
  },

  subtitle: {
    color: "#9CA3AF",
    fontSize: 14,
    marginTop: 8,
  },

  form: {
    width: "100%",
    backgroundColor: "#1F2937",
    padding: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#374151",
  },

  title: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },

  description: {
    color: "#9CA3AF",
    fontSize: 13,
    lineHeight: 20,
    marginBottom: 28,
  },

  label: {
    color: "#E5E7EB",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 9,
  },

  input: {
    backgroundColor: "#111827",
    borderWidth: 1,
    borderColor: "#374151",
    borderRadius: 12,
    height: 52,
    paddingHorizontal: 15,
    color: "#FFFFFF",
    fontSize: 14,
    marginBottom: 20,
  },

  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: -8,
    marginBottom: 25,
  },

  forgotText: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "500",
  },

  button: {
    backgroundColor: "#8B5CF6",
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 5,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 25,
  },

  registerText: {
    color: "#9CA3AF",
    fontSize: 13,
  },

  registerLink: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "bold",
  },

  footer: {
    color: "#4B5563",
    fontSize: 10,
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 35,
  },
});

