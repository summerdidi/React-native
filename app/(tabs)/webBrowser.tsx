import * as WebBrowser from "expo-web-browser";
import React from "react";
import { Button, StyleSheet, Text, View } from "react-native";

const WebBrowsers = () => {
  const handlePress = async () => {
    const url = "https://expo.dev";
    debugger;
    const result = await WebBrowser.openBrowserAsync(url);
    console.log("result", result);
  };

  return (
    <View style={styles.container}>
      <Text>WebBrowser</Text>
      <Button title="expo 열기" onPress={handlePress} />
    </View>
  );
};

export default WebBrowsers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
