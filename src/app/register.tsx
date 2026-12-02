
import { Link } from "expo-router";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function Register() {
  return (
    <ScrollView
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.logoContainer}>
        <Text style={styles.logo}>
          Ani<Text style={styles.logoHighlight}>Track</Text>
        </Text>
        <Text style={styles.subtitle}>
          Seu universo de séries e animes.
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.title}>Crie sua conta!</Text>
        <Text style={styles.description}>
          Cadastre-se para organizar seus animes e séries favoritos.
        </Text>

        <Text style={styles.label}>Usuário</Text>
        <TextInput
          style={styles.input}
          placeholder="Escolha um nome de usuário"
          placeholderTextColor="#6B7280"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Digite seu email"
          placeholderTextColor="#6B7280"
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Senha</Text>
        <TextInput
          style={styles.input}
          placeholder="Crie uma senha"
          placeholderTextColor="#6B7280"
          secureTextEntry
        />

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Criar conta</Text>
        </TouchableOpacity>

        <View style={styles.loginContainer}>
          <Text style={styles.loginText}>
            Já possui uma conta? 
          </Text>
          <Link href="/" style={styles.loginLink}>
            Faça login
          </Link>
        </View>
      </View>

      <Text style={styles.footer}>
        ANI TRACK • SUA BIBLIOTECA PESSOAL
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#111827",
    justifyContent: "center",
    paddingHorizontal: 28,
    paddingVertical: 40,
  },

  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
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

  button: {
    backgroundColor: "#8B5CF6",
    height: 52,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 8,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginTop: 25,
  },

  loginText: {
    color: "#9CA3AF",
    fontSize: 13,
  },

  loginLink: {
    color: "#A78BFA",
    fontSize: 13,
    fontWeight: "bold",
    marginLeft: 4,
  },

  footer: {
    color: "#4B5563",
    fontSize: 10,
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 35,
  },
});
