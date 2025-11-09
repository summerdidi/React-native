import * as SplashScreen from "expo-splash-screen";
import React, { useCallback, useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import SplashIcon from "../assets/images/appicon.svg";

interface AnimatedSplashScreenProps {
  isDataReady: boolean;
  onAnimationFinish: () => void;
}

const AnimatedSplashScreen: React.FC<AnimatedSplashScreenProps> = ({
  isDataReady,
  onAnimationFinish,
}) => {
  const opacity = useRef(new Animated.Value(1)).current;
  const scale = useRef(new Animated.Value(1)).current;

  const onLayout = useCallback(async () => {
    try {
      await SplashScreen.hideAsync();
    } catch (e) {
      onAnimationFinish();
    }
  }, [onAnimationFinish]);

  useEffect(() => {
    if (isDataReady) {
      console.log("스플래시 데이터 준비 완료. svg 애니메이션 시작");
      Animated.parallel([
        Animated.timing(opacity, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start(() => {
        onAnimationFinish();
      });
    }
  }, [isDataReady, opacity, scale, onAnimationFinish]);

  return (
    <View style={styles.container} onLayout={onLayout}>
      <Animated.View
        style={{
          opacity: opacity,
          transform: [{ scale: scale }],
        }}
      >
        <SplashIcon width={200} height={200} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
  },
});

export default AnimatedSplashScreen;
