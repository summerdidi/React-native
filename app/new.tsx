import { useRouter } from "expo-router";
import React from "react";
import { Button, View } from "react-native";

export default function Screen() {
  const router = useRouter();
  return (
    <View>
      <Button title="new" onPress={() => router.back()} />
    </View>
  );
}
