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
      console.error("스플래시 스크린 숨기기 실패:", e);
      // 에러가 발생해도 앱은 계속 진행
    }
  }, []);

  useEffect(() => {
    if (isDataReady) {
      console.log("스플래시 데이터 준비 완료. svg 애니메이션 시작");
      
      // 타임아웃 설정: 애니메이션이 완료되지 않아도 최대 2초 후에는 진행
      const timeoutId = setTimeout(() => {
        console.warn("스플래시 애니메이션 타임아웃, 강제 완료");
        onAnimationFinish();
      }, 2000);
      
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
        clearTimeout(timeoutId);
        onAnimationFinish();
      });
      
      return () => {
        clearTimeout(timeoutId);
      };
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
