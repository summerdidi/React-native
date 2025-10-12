import { useRouter } from "expo-router";
import React from "react";
import { Button, View } from "react-native";

export default function DetailsScreen() {
  const router = useRouter();
  return (
    <View>
      <Button title="뒤로가기" onPress={() => router.replace("/new")} />
    </View>
  );
}
