import { useState } from "react";
import { Alert, Button, Platform, StyleSheet, Text, View } from "react-native";
import { HapticType, triggerHaptic } from "../../modules/my-haptic-module";

export default function App() {
  const [lastTriggered, setLastTriggered] = useState<string>("");

  const onHapticPress = (type: HapticType) => {
    console.log(`🔄 햅틱 트리거: ${type}`);
    triggerHaptic(type);
    setLastTriggered(type);

    if (__DEV__) {
      Alert.alert("햅틱 트리거됨", `타입: ${type}`, [{ text: "OK" }]);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.platform}>
        현재 플랫폼: {Platform.OS === "ios" ? "iOS" : "Android"}
      </Text>

      {lastTriggered && (
        <Text style={styles.feedback}>✅ 마지막 트리거: {lastTriggered}</Text>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title="Success (성공)"
          onPress={() => onHapticPress("success")}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button
          title="Warning (경고)"
          onPress={() => onHapticPress("warning")}
        />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Error (에러)" onPress={() => onHapticPress("error")} />
      </View>

      <View style={styles.separator} />

      <View style={styles.buttonContainer}>
        <Button title="Light (가볍게)" onPress={() => onHapticPress("light")} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Medium (중간)" onPress={() => onHapticPress("medium")} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Heavy (무겁게)" onPress={() => onHapticPress("heavy")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
  platform: {
    fontSize: 16,
    color: "#555",
    marginBottom: 10,
  },
  feedback: {
    fontSize: 14,
    color: "#007AFF",
    marginBottom: 20,
    fontWeight: "600",
  },
  buttonContainer: {
    marginVertical: 6,
    width: "80%",
  },
  separator: {
    marginVertical: 15,
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    width: "80%",
  },
});
