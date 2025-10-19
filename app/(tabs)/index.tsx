import * as Location from "expo-location";
import { AppleMaps, GoogleMaps } from "expo-maps";
import { useState } from "react";
import {
  Alert,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function HomeScreen() {
  const [location, setLocation] = useState<Location.LocationObject | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [cameraPosition, setCameraPosition] = useState({
    coordinates: {
      latitude: 37.5665,
      longitude: 126.978,
    },
    zoom: 15,
  });

  const latitude = location?.coords.latitude || 37.5665;
  const longitude = location?.coords.longitude || 126.978;

  const getCurrentLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert("위치 권한이 필요합니다.");
        return;
      }

      let location = await Location.getCurrentPositionAsync();
      setLocation(location);

      setCameraPosition({
        coordinates: {
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        },
        zoom: 10,
      });

      Alert.alert(
        `${location.coords.latitude} , ${location.coords.longitude} 위치를 가져왔습니다.`
      );
    } catch (error) {
      Alert.alert("위치를 가져올 수 없습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  if (Platform.OS === "ios") {
    return (
      <View style={{ flex: 1 }}>
        <AppleMaps.View
          style={{ flex: 1 }}
          markers={[{ coordinates: { latitude, longitude }, title: "내 위치" }]}
          cameraPosition={cameraPosition}
        />
        <TouchableOpacity
          style={styles.locationButton}
          disabled={isLoading}
          onPress={getCurrentLocation}
        >
          <Text style={styles.buttonText}>
            {isLoading ? "위치 가져오는 중..." : "📍 현재 위치 가져오기"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  } else if (Platform.OS === "android") {
    return (
      <View style={{ flex: 1 }}>
        <GoogleMaps.View
          style={{ flex: 1 }}
          markers={[{ coordinates: { latitude, longitude }, title: "내 위치" }]}
        />
        <TouchableOpacity
          style={styles.locationButton}
          disabled={isLoading}
          onPress={getCurrentLocation}
        >
          <Text style={styles.buttonText}>
            {isLoading ? "위치 가져오는 중..." : "📍 현재 위치 가져오기"}
          </Text>
        </TouchableOpacity>
      </View>
    );
  } else {
    return <Text>Maps are only available on Android and iOS</Text>;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  locationButton: {
    position: "absolute",
    bottom: 50,
    left: 20,
    right: 20,
    backgroundColor: "#007AFF",
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 25,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
