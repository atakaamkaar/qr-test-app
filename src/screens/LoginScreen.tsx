import { useState } from "react";
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { otpLogin } from "../services/auth.service";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const [mobile, setMobile] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const router = useRouter();

  const handleSendOtp = () => {
    if (mobile.length !== 11) {
      setError("شماره موبایل معتبر نیست");
      return;
    }

    try {
      console.log(1);

      setError("");
      setLoading(true);

      const res = otpLogin(mobile);
      console.log("OTP sent:", res);

      
        router.push({
          pathname: "/otp",
          params: { mobile },
        });

      // Step بعدی: navigate to OTP screen
    } catch (err: any) {
      setError("ارسال کد با خطا مواجه شد");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ورود</Text>
      <Text style={styles.subtitle}>شماره موبایل خود را وارد کنید</Text>

      <TextInput
        style={styles.input}
        placeholder="09128277075"
        keyboardType="phone-pad"
        value={mobile}
        onChangeText={setMobile}
        maxLength={11}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}

      <TouchableOpacity
        style={styles.button}
        onPress={handleSendOtp}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>دریافت کد</Text>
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
    fontSize: 28,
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
  input: {
    opacity: 0.5,
    height: 48,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  button: {
    height: 48,
    backgroundColor: "#007AFF",
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  error: {
    color: "red",
    marginBottom: 12,
    textAlign: "center",
  },
});
