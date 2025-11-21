import Constants from "expo-constants";
import * as Device from "expo-device";
import * as Notifications from "expo-notifications";
import { useEffect, useRef, useState } from "react";
import { AppState, Button, Platform, Text, View } from "react-native";

const PUSH_DISABLED_MESSAGE = "Push notifications unavailable in this build.";

async function sendPushNotification(expoPushToken: string) {
  console.log('📤 푸시 알림 전송 시작...');
  console.log('  - 토큰:', expoPushToken);
  console.log('  - AppState:', AppState.currentState);
  console.log('  - Platform.OS:', Platform.OS);
  
  const message = {
    to: expoPushToken,
    sound: "default",
    title: "안녕~",
    body: "알림이 뜬다!",
    data: { someData: "goes here" },
  };

  console.log('  - 메시지:', JSON.stringify(message, null, 2));

  try {
    const response = await fetch("https://exp.host/--/api/v2/push/send", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Accept-encoding": "gzip, deflate",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(message),
    });

    const responseData = await response.json();
    console.log('  - 응답 상태:', response.status);
    console.log('  - 응답 데이터:', JSON.stringify(responseData, null, 2));
    
    if (response.ok && responseData.data?.status === 'ok') {
      console.log('✅ 푸시 알림 전송 성공!');
    } else {
      console.error('❌ 푸시 알림 전송 실패:', responseData);
    }
  } catch (error) {
    console.error('❌ 푸시 알림 전송 중 오류:', error);
  }
}

function handleRegistrationError(errorMessage: string) {
  console.warn(errorMessage);
  return errorMessage;
}

async function registerForPushNotificationsAsync(): Promise<string> {
  try {
    const isPhysicalDevice =
      Device?.isDevice ??
      (Constants as any)?.isDevice ??
      false;
    
    const isPushEnabled =
      Constants?.expoConfig?.extra?.featureFlags?.enablePushNotifications ===
      true;

    console.log('  - isPushEnabled:', isPushEnabled);
    console.log('  - isPhysicalDevice:', isPhysicalDevice);

    if (!isPushEnabled) {
      console.warn('⚠️ Push notifications are disabled in config');
      return handleRegistrationError(
        "Push notifications are disabled for this build."
      );
    }

    if (Platform.OS === "android") {
      try {
        await Notifications.setNotificationChannelAsync("default", {
          name: "default",
          importance: Notifications.AndroidImportance.MAX,
          vibrationPattern: [0, 250, 250, 250],
          lightColor: "#FF231F7C",
        });
      } catch (error) {
        console.warn('알림 채널 설정 실패:', error);
      }
    }

    if (!isPhysicalDevice) {
      console.warn('⚠️ 시뮬레이터에서는 푸시 알림을 사용할 수 없습니다');
      return handleRegistrationError(
        "Must use a physical device for push notifications."
      );
    }

    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      return handleRegistrationError(
        "Push notification permissions were not granted."
      );
    }

    const projectId =
      Constants?.expoConfig?.extra?.eas?.projectId ??
      Constants?.easConfig?.projectId;
    if (!projectId) {
      return handleRegistrationError("Project ID not found.");
    }

    const pushTokenString = (
      await Notifications.getExpoPushTokenAsync({
        projectId,
      })
    ).data;
    console.log('푸시 토큰:', pushTokenString);
    return pushTokenString;
  } catch (e: unknown) {
    const errorMessage = `${e}`;
    console.error('푸시 알림 등록 오류:', errorMessage);
    if (errorMessage.includes("aps-environment")) {
      return handleRegistrationError(
        "Push notifications require a paid Apple Developer account or an EAS Build with push capabilities."
      );
    }
    return handleRegistrationError(errorMessage);
  }
}

export default function App() {
  const [expoPushToken, setExpoPushToken] =
    useState<string>(PUSH_DISABLED_MESSAGE);
  const [notification, setNotification] = useState<
    Notifications.Notification | undefined
  >(undefined);
  const processedNotificationIds = useRef<Set<string>>(new Set());

  useEffect(() => {
    // 알림 핸들러를 안전하게 설정
    try {
      Notifications.setNotificationHandler({
        handleNotification: async (notification) => {
          console.log('🔔 setNotificationHandler 호출됨');
          console.log('  - 알림 내용:', {
            title: notification.request.content.title,
            body: notification.request.content.body,
            data: notification.request.content.data,
          });
          
          // 로컬 알림으로 인한 중복 표시 방지
          const data = notification.request.content.data as Record<string, unknown> | undefined;
          if (data?.__isLocalMirror === true) {
            console.log('  - 🔁 로컬 알림 무시 (중복 방지)');
            return {
              shouldPlaySound: false,
              shouldSetBadge: false,
              shouldShowBanner: false,
              shouldShowList: false,
            };
          }
          
          console.log('  - AppState:', AppState.currentState);
          console.log('  - Platform.OS:', Platform.OS);
          console.log('  - trigger:', notification.request.trigger);
          
          // iOS 포그라운드에서도 알림을 표시하기 위해 모든 옵션을 true로 설정
          const result = {
            shouldPlaySound: true,
            shouldSetBadge: true,
            shouldShowBanner: true, // iOS 포그라운드에서 배너 표시
            shouldShowList: true, // 알림 센터에 표시
          };
          
          console.log('  - 반환값:', result);
          
          return result;
        },
      });
    } catch (error) {
      console.error('알림 핸들러 설정 실패:', error);
    }

    // 푸시 알림 등록을 안전하게 처리
    registerForPushNotificationsAsync()
      .then((token) => {
        if (token && typeof token === 'string') {
          setExpoPushToken(token);
        } else {
          setExpoPushToken(PUSH_DISABLED_MESSAGE);
        }
      })
      .catch((error) => {
        console.error('푸시 알림 등록 중 오류:', error);
        setExpoPushToken(PUSH_DISABLED_MESSAGE);
      });

    const notificationListener = Notifications.addNotificationReceivedListener(
      async (notification) => {
        console.log('📬 알림 수신됨 (addNotificationReceivedListener)');
        console.log('  - 알림 내용:', {
          title: notification.request.content.title,
          body: notification.request.content.body,
          data: notification.request.content.data,
        });
        console.log('  - AppState:', AppState.currentState);
        console.log('  - Platform.OS:', Platform.OS);
        console.log('  - trigger:', notification.request.trigger);
        console.log('  - identifier:', notification.request.identifier);
        
        // 로컬 알림으로 인한 재호출 방지
        const data = notification.request.content.data as Record<string, unknown> | undefined;
        if (data?.__isLocalMirror === true) {
          console.log('  - 🔁 로컬 알림으로 인한 재호출 무시');
          return;
        }
        
        setNotification(notification);
        
        // iOS 포그라운드에서 setNotificationHandler가 호출되지 않는 경우를 대비해
        // 직접 로컬 알림을 스케줄링하여 배너를 표시
        const notificationId = notification.request.identifier;
        const isPushNotification = 
          notification.request.trigger && 
          'type' in notification.request.trigger &&
          notification.request.trigger.type === 'push';
        const isForegroundIOS = 
          Platform.OS === "ios" && 
          AppState.currentState === "active" &&
          isPushNotification;
        
        if (isForegroundIOS && !processedNotificationIds.current.has(notificationId)) {
          processedNotificationIds.current.add(notificationId);
          console.log('  - iOS 포그라운드 푸시 알림: 로컬 알림으로 재전송 시도...');
          
          // iOS 알림 권한 확인
          const permissions = await Notifications.getPermissionsAsync();
          console.log('  - 알림 권한 상태:', permissions);
          
          if (permissions.status !== 'granted') {
            console.error('  - ❌ 알림 권한이 없습니다!');
            processedNotificationIds.current.delete(notificationId);
            return;
          }
          
          try {
            // iOS 포그라운드에서 알림을 표시하기 위해 로컬 알림 즉시 스케줄링
            const localNotificationId = await Notifications.scheduleNotificationAsync({
              content: {
                title: notification.request.content.title ?? "알림",
                body: notification.request.content.body ?? "",
                sound: "default",
                badge: 1,
                data: {
                  ...notification.request.content.data,
                  __isLocalMirror: true,
                },
              },
              trigger: null, // null = 즉시 표시
            });
            console.log('  - ✅ 로컬 알림 스케줄링 성공, ID:', localNotificationId);
            
            // iOS에서 포그라운드 알림이 표시되지 않는 경우를 대비해
            // setNotificationHandler가 로컬 알림도 처리하도록 함
            console.log('  - ⚠️ iOS 포그라운드에서는 알림이 표시되지 않을 수 있습니다.');
            console.log('  - 💡 iOS 설정 → 알림 → (앱 이름) → 알림 스타일을 "배너"로 설정하세요.');
          } catch (error) {
            console.error('  - ❌ 로컬 알림 스케줄링 실패:', error);
            processedNotificationIds.current.delete(notificationId);
          }
        }
      }
    );

    const responseListener =
      Notifications.addNotificationResponseReceivedListener((response) => {
        console.log('👆 알림 탭됨 (addNotificationResponseReceivedListener)');
        console.log('  - 응답:', JSON.stringify(response, null, 2));
      });
    return () => {
      notificationListener.remove();
      responseListener.remove();
    };
  }, []);

  return (
    <View
      style={{ flex: 1, alignItems: "center", justifyContent: "space-around" }}
    >
      <Text>Your Expo push token: {expoPushToken}</Text>
      <View style={{ alignItems: "center", justifyContent: "center" }}>
        <Text>
          Title: {notification && notification.request.content.title}{" "}
        </Text>
        <Text>Body: {notification && notification.request.content.body}</Text>
        <Text>
          Data:{" "}
          {notification && JSON.stringify(notification.request.content.data)}
        </Text>
      </View>
      <Button
        title="Press to Send Notification"
        onPress={async () => {
          console.log('🔘 버튼 클릭됨');
          console.log('  - expoPushToken:', expoPushToken);
          console.log('  - AppState:', AppState.currentState);
          
          if (!expoPushToken.startsWith("ExponentPushToken")) {
            console.warn('⚠️ 유효하지 않은 푸시 토큰');
            return;
          }
          await sendPushNotification(expoPushToken);
        }}
      />
    </View>
  );
}

