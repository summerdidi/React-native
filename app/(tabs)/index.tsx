import { FlashList, useLayoutState } from "@shopify/flash-list";
import React, { useState } from "react";
import {
  FlatList,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const DUMMY_DATA = Array.from({ length: 5000 }, (_, index) => ({
  id: `item-${index}`,
  text: `아이템 번호 #${index}`,
}));

const Item: React.FC<{ text: string }> = React.memo(function Item({ text }) {
  return (
    <View style={styles.item}>
      <Text style={styles.itemText}>{text}</Text>
    </View>
  );
});

// ScrollView
const ScrollViewExample = () => (
  <SafeAreaView style={styles.container}>
    <Text style={styles.title}>ScrollView 예제 (5000개)</Text>
    <ScrollView>
      {DUMMY_DATA.map((item) => (
        <Item key={item.id} text={item.text} />
      ))}
    </ScrollView>
  </SafeAreaView>
);

// FlatList
const FlatListExample = () => (
  <SafeAreaView style={styles.container}>
    <Text style={styles.title}>FlatList 예제 (표준 최적화)</Text>
    <FlatList
      data={DUMMY_DATA}
      renderItem={({ item }) => <Item text={item.text} />}
      keyExtractor={(item) => item.id} // key id
      initialNumToRender={10}
      maxToRenderPerBatch={10}
      windowSize={5}
      getItemLayout={(data, index) => ({
        length: 80 + 16,
        offset: (80 + 16) * index,
        index,
      })}
      contentContainerStyle={{ paddingHorizontal: 40 }}
    />
  </SafeAreaView>
);

// FlashList
const FlashListExample = () => (
  <SafeAreaView style={styles.container}>
    <Text style={styles.title}>FlashList v2 예제 (최신 기능)</Text>
    <View style={{ flex: 1 }}>
      <FlashList
        data={DUMMY_DATA}
        renderItem={({ item }) => <DynamicItem text={item.text} />}
        keyExtractor={(item) => item.id}
        onStartReached={() => console.log("리스트의 시작점에 도달했습니다.")}
        onStartReachedThreshold={0.1}
        onEndReached={() => console.log("리스트의 끝에 도달했습니다.")}
        onEndReachedThreshold={0.1}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      />
    </View>
  </SafeAreaView>
);

const DynamicItem: React.FC<{ text: string }> = React.memo(function Item({
  text,
}) {
  const [isExpanded, setIsExpanded] = useLayoutState(false);

  const height = isExpanded ? 150 : 80;

  return (
    <Pressable onPress={() => setIsExpanded(!isExpanded)}>
      <View
        style={[
          styles.item,
          { height, backgroundColor: isExpanded ? "#d8b4fe" : "#f9c2ff" },
        ]}
      >
        <Text style={styles.itemText}>{text}</Text>
        {isExpanded && <Text style={{ marginTop: 10 }}>늘리기</Text>}
      </View>
    </Pressable>
  );
});

export default function Screen() {
  const [currentExample, setCurrentExample] = useState<
    "scroll" | "flat" | "flash"
  >("scroll");

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.buttonContainer}>
        <Text
          style={[
            styles.button,
            currentExample === "scroll" && styles.activeButton,
          ]}
          onPress={() => setCurrentExample("scroll")}
        >
          ScrollView
        </Text>
        <Text
          style={[
            styles.button,
            currentExample === "flat" && styles.activeButton,
          ]}
          onPress={() => setCurrentExample("flat")}
        >
          FlatList
        </Text>
        <Text
          style={[
            styles.button,
            currentExample === "flash" && styles.activeButton,
          ]}
          onPress={() => setCurrentExample("flash")}
        >
          FlashList
        </Text>
      </View>

      {currentExample === "scroll" && <ScrollViewExample />}
      {currentExample === "flat" && <FlatListExample />}
      {currentExample === "flash" && <FlashListExample />}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1 },
  container: { flex: 1, marginTop: StatusBar.currentHeight || 0 },
  buttonContainer: {
    flexDirection: "row",
    padding: 10,
    justifyContent: "space-around",
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
  },
  button: { padding: 10, borderRadius: 8, overflow: "hidden" },
  activeButton: { backgroundColor: "#007AFF", color: "white" },
  title: { fontSize: 18, fontWeight: "bold", padding: 16, textAlign: "center" },
  item: {
    backgroundColor: "#f9c2ff",
    padding: 20,
    marginVertical: 8,
    height: 80,
    borderRadius: 8,
    justifyContent: "center",
  },
  itemText: { fontSize: 18 },
});
