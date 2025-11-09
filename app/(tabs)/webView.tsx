import React from "react";
import { StyleSheet } from "react-native";
import { WebView } from "react-native-webview";

const WebViews = () => {
  return (
    <WebView style={styles.container} source={{ uri: "https://expo.dev" }} />
  );
};

export default WebViews;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
