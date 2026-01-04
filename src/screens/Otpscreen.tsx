import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useState, useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { useRouter } from "expo-router";

export default function OtpScreen() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const inputRef = useRef<TextInput>(null);
  const { login } = useAuth();
  const router = useRouter();

  const handleVerify = async () => {
    if (code.length !== 4) {
      setError("کد ۴ رقمی را کامل وارد کنید");
      return;
    }

    try {
      setError("");
      setLoading(true);

      // 🔴 بعداً اینجا OTP واقعی میاد
      await login("TEST_TOKEN_123");

      router.replace("/(tabs)");
    } catch {
      setError("کد وارد شده نامعتبر است");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>تأیید کد</Text>
      <Text style={styles.subtitle}>کد ارسال‌شده را وارد کنید</Text>

      <TextInput
        ref={inputRef}
        style={styles.input}
        keyboardType="number-pad"
        maxLength={4}
        value={code}
        onChangeText={setCode}
        textAlign="center"
        autoFocus
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={styles.button}
        onPress={handleVerify}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>تأیید</Text>
        )}
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 24,
    justifyContent: "center",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 32,
  },
  otpBox: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    width: 52,
    height: 56,
  },
  otpText: {
    fontSize: 20,
    color: "#000",
  },
  button: {
    height: 48,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 24,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  error: {
    color: "red",
    marginTop: 16,
    textAlign: "center",
  },
  input: {
    height: 56,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    fontSize: 24,
    letterSpacing: 12,
    textAlign: "center",
    marginBottom: 16,
  }
});
