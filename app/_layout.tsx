import { useColorScheme } from "@/hooks/use-color-scheme";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useState } from "react";
import { Alert } from "react-native";
import "react-native-reanimated";
import AnimatedSplashScreen from "../components/AnimatedSplashScreen";

// expo-updates를 안전하게 import
let Updates: typeof import("expo-updates") | null = null;
try {
  Updates = require("expo-updates");
} catch (error) {
  console.log("expo-updates 모듈을 사용할 수 없습니다 (개발 모드일 가능성)");
}

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

export const unstable_settings = {
  anchor: "(tabs)",
};

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [isDataReady, setDataReady] = useState(false);
  const [isAnimationComplete, setAnimationComplete] = useState(false);

  useEffect(() => {
    async function prepareData() {
      try {
        console.log("로딩 데이터 시작..");
        await new Promise((resolve) => setTimeout(resolve, 0));
        console.log("데이터 로딩 완료");
        setDataReady(true);
      } catch (error) {
        console.error("데이터 로딩 오류:", error);
        // 에러가 발생해도 데이터 준비 완료로 표시
        setDataReady(true);
      }
    }
    prepareData();
  }, []);

  useEffect(() => {
    async function onFetchUpdateAsync() {
      try {
        // Updates 모듈이 없는 경우 (개발 모드)
        if (!Updates) {
          console.log("Updates 모듈을 사용할 수 없습니다 (개발 모드일 가능성)");
          console.log("현재 환경:", __DEV__ ? "개발 모드" : "프로덕션 모드");
          return;
        }

        // Updates가 활성화되어 있는지 확인
        if (!Updates.isEnabled) {
          console.log("Updates가 비활성화되어 있음");
          return;
        }
        
        console.log("Updates 활성화됨 - 업데이트 확인 중...");
        const update = await Updates.checkForUpdateAsync();
        
        if (update.isAvailable) {
          console.log("새로운 업데이트 발견됨");
          await Updates.fetchUpdateAsync();
          Alert.alert(
            "업데이트",
            "새로운 버전이 있습니다. 앱을 재시작하여 업데이트할까요?",
            [
              {
                text: "아니오",
                style: "cancel",
                onPress: () => {
                  console.log("사용자가 업데이트를 취소했습니다");
                },
              },
              {
                text: "예",
                onPress: async () => {
                  console.log("업데이트 진행 중...");
                  await Updates.reloadAsync();
                },
              },
            ]
          );
        } else {
          console.log("업데이트 없음 - 최신 버전입니다");
        }
      } catch (error) {
        console.error("Error fetching update:", error);
        // 개발 모드에서는 에러가 발생할 수 있으므로 무시
        if (__DEV__) {
          console.log("개발 모드에서는 Updates를 사용할 수 없습니다");
        }
      }
    }
    onFetchUpdateAsync();
  }, []);

  // 최대 3초 후에는 강제로 메인 화면으로 이동
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (!isAnimationComplete) {
        console.warn("스플래시 스크린 타임아웃, 강제로 메인 화면으로 이동");
        setDataReady(true);
        setAnimationComplete(true);
      }
    }, 3000);

    return () => clearTimeout(timeoutId);
  }, [isAnimationComplete]);

  if (!isDataReady || !isAnimationComplete) {
    return (
      <AnimatedSplashScreen
        isDataReady={isDataReady}
        onAnimationFinish={() => {
          console.log("애니메이션 완료됨");
          setAnimationComplete(true);
        }}
      />
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="details" options={{ title: "Details" }} />
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}
