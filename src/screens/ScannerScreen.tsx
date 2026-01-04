import { Camera, CameraView } from "expo-camera";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  Linking,
  Platform,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function ScannerScreen() {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [scanned, setScanned] = useState(false);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === "granted");
    })();
  }, []);

  const handleBarcodeScanned = (event: any) => {
    setScanned(true);

    const data = event?.data ?? event?.nativeEvent?.data;

    console.log("QR Data:", data);

    // data === GUID
    router.push({
      pathname: "/result",
      params: { guid: data },
    });
  };

  const askPermission = async () => {
    const { status } = await Camera.requestCameraPermissionsAsync();
    setHasPermission(status === "granted");
  };

  const openAppSettings = async () => {
    if (typeof Linking.openSettings === "function") {
      try {
        await Linking.openSettings();
      } catch (e) {
        Alert.alert("خطا", "باز کردن تنظیمات ممکن نیست");
      }
      return;
    }

    if (Platform.OS === "web") {
      Alert.alert(
        "تنظیمات دوربین",
        "لطفاً دسترسی دوربین را از تنظیمات مرورگر یا سیستم فعال کنید.\nمثلاً در Chrome: روی قفل کنار نوار آدرس → Permissions → Camera."
      );
      return;
    }

    Alert.alert("خطا", "امکان باز کردن تنظیمات در این پلتفرم وجود ندارد.");
  };

  if (hasPermission === null) {
    return <Text>در حال درخواست دسترسی دوربین...</Text>;
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <Text>دسترسی به دوربین رد شده است</Text>
        <Button title="درخواست مجدد دسترسی" onPress={askPermission} />
        <Button title="بازکردن تنظیمات" onPress={openAppSettings} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        facing={"back"}
        barcodeScannerSettings={{ barcodeTypes: ["qr"] }}
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        style={StyleSheet.absoluteFillObject}
      />

      {scanned && (
        <View style={styles.buttonContainer}>
          <Button title="اسکن مجدد" onPress={() => setScanned(false)} />
        </View>
      )}
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  buttonContainer: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
  },
});
