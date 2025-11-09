import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Toast from "react-native-toast-message";

export default function PatchPackageDemo() {
  const showSuccessToast = () => {
    Toast.show({
      type: "success",
      text1: "성공! 🎉",
      text2: "토스트 메시지가 표시됩니다",
      position: "bottom",
      visibilityTime: 10000,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>patch-package</Text>
      <Text style={styles.title}>라이브러리 긴급 수정</Text>
      <Text style={styles.title}></Text>

      <View style={styles.buttonContainer}>
        <Button title="토스트" onPress={showSuccessToast} color="#4CAF50" />
      </View>

      <Toast />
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
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 30,
    textAlign: "center",
    color: "#666",
  },
  buttonContainer: {
    width: "100%",
    gap: 15,
    marginBottom: 30,
  },
});
