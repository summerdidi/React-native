# React Native 강의 노트

## 프로젝트 정보

- **프로젝트명**: my-react-native-app
- **Expo SDK**: 54
- **React Native**: 0.81.4
- **React**: 19.1.0
- **프레임워크**: Expo (공식 문서에서 추천하는 방식)
- **라우터**: Expo Router (React Navigation 기반)

---

## 강의 내용

### 프로젝트 세팅하기

#### Expo 프로젝트 생성

```bash
# Node.js LTS 이상 버전 필요
npx create-expo-app@latest my-react-native-app

# 구체적인 SDK 버전을 표시하고 싶다면
# npx create-expo-app@latest my-react-native-app --template default@sdk-54

cd my-react-native-app
```

#### 실행 명령어

```bash
npm run android    # npx expo start --android
npm run ios        # npx expo start --ios
npm run web        # 웹에서 실행
```

**Expo Go**: 빠르게 결과물을 확인하는 용도 (네이티브 모듈은 사용 불가)
- QR 코드를 인식하면 실제 기기에서 테스트 가능

#### SDK 버전 업데이트

```bash
# SDK 업데이트
npx expo install expo@54

# 현재 SDK와 호환되는 버전으로 패키지 업데이트
npx expo install --fix

# SDK 버전에 맞게 업데이트 확인
npx expo install --check
```

**중요**: Expo에서는 `npm install`보다 `expo install`을 사용하는 것이 중요합니다. `expo install --fix`를 하면 현재 SDK와 호환되는 버전으로 자동 설치됩니다.



---

### Expo Router로 내비게이션 구현하기

#### Expo Router

- React Navigation 기반의 **파일 기반 라우터**
- Next.js Router와 비슷한 구조
- 웹을 기준으로 생각하면 됨 (모든 페이지는 주소가 있음)

#### 파일 기반 라우팅

- `index.tsx` → `/` (루트 경로)
- `setting.tsx` → `/setting`
- `(그룹)` → 주소에는 반영되지 않는 특수 폴더
  - `(tabs)` → 하단 탭 내비게이션 (주소에 반영 안 됨)
  - `(tabs)` 내부의 파일들에는 전부 하단 탭 내비게이션이 보임

#### Navigation Pattern

1. **Stack Navigator**
   - 화면을 스택처럼 쌓아서 관리
   - `app/_layout.tsx`에서 `Stack` 컴포넌트 사용
   - 각 화면을 `Stack.Screen`으로 등록
   - 뒤로가기 버튼 자동 제공

2. **Bottom Tab Navigator**
   - 하단에 탭 바를 표시
   - `app/(tabs)/_layout.tsx`에서 `Tabs` 컴포넌트 사용
   - 각 탭을 `Tabs.Screen`으로 등록
   - 아이콘과 타이틀 설정 가능

#### 화면 이동하기

1. **Link 컴포넌트**
   - 선언적 방식으로 화면 이동
   - `expo-router`의 `Link` 컴포넌트 사용

2. **useRouter Hook**
   - 프로그래밍 방식으로 네비게이션 제어
   - `router.push()`: 새 화면으로 이동 (히스토리에 추가)
   - `router.replace()`: 현재 화면을 교체 (히스토리 대체)
   - `router.back()`: 이전 화면으로 돌아가기

#### Dynamic Routing

- **URL이 변하는 화면**을 만들 때 사용
- `[동적주소].tsx`: 파일명에 대괄호를 사용하여 동적 경로 생성
  - 예: `[id].tsx` → `/users/123`, `/users/456` 등
- **useLocalSearchParams**: URL 파라미터를 가져오는 Hook
  - `const { id } = useLocalSearchParams()`로 파라미터 접근
- `+not-found.tsx`: 주소에 해당하는 파일을 못 찾았을 때 표시

#### Deep Linking

- **커스텀 URL을 통해 앱의 특정 화면으로 진입**
- `app.json`에서 `scheme` 설정 필요
- 외부 링크나 알림을 통해 앱의 특정 화면으로 이동 가능
- 예: `myapp://users/123` 같은 커스텀 URL로 앱 열기

---



### React Query & Zustand 

#### React Query

- **서버 상태 관리** 라이브러리
- **캐싱 메커니즘 내장**: 한 번 가져온 데이터를 자동으로 캐싱
- **자동 백그라운드 데이터 리프레시**: 데이터를 최신 상태로 유지
- **중복 요청 자동 제거**: 동일한 요청이 여러 번 발생해도 한 번만 실행
- 서버 상태 관리에 최적화

#### Zustand

- **클라이언트 로컬 상태 관리** 라이브러리
- Context API보다 간단하게 전역 상태 공유 가능
- 가볍고 사용하기 쉬움

#### Todos 예제

**기능**:
- **GET**: 목록 불러오기 (query)
- **POST**: 목록 추가 (mutation)
- **DELETE**: 목록 삭제 (mutation)
- **필터링**: 필터값으로 완료와 미완료 목록을 보여줌 (zustand)

**구조**:

1. **API 호출 함수 정의** (`api/index.ts`)
   - axios call만 있음
   - `getTodos`, `addTodo`, `deleteTodo`, `toggleTodo` 함수 정의

2. **Zustand 세팅** (`store/todoStore.ts`)
   - store에 클라이언트 initial 상태를 정의
   - 상태를 업데이트 할 수 있는 함수를 정의
   - 필터 상태 관리 (all, completed, incompleted)

3. **Hooks** (`hooks/todos/useTodosManager.ts`)
   - **서버 상태**: todos, loading, error
   - **추가, 삭제 기능**: mutation 함수들
   - **클라이언트 상태**: filter (all, completed, incomplete)

---

### 실무에서 바로 쓰는 React Native 목록 최적화

#### ScrollView

- **문제점**: 5000개 목록을 렌더링하면 **화면 끊김** 발생
- 모든 아이템을 한 번에 렌더링하기 때문에 성능 저하
- 대량의 데이터에는 부적합

#### FlatList

- **가상화(Virtualization)**를 통한 성능 최적화
- 화면에 보이는 아이템만 렌더링
- 필수 props:
  - `data`: 렌더링할 데이터 배열
  - `renderItem`: 각 아이템을 렌더링하는 함수
  - `keyExtractor`: 각 아이템의 고유 키를 추출하는 함수
- **getItemLayout으로 최적화**:
  - 아이템의 높이가 고정되어 있을 때 사용
  - 레이아웃 계산을 미리 해서 성능 향상
- `Header`, `Footer` 추가 가능
- 인피니트 스크롤링 지원 (`onEndReached`)

#### FlashList

- **설치**: `@shopify/flash-list` 패키지 설치
- FlatList보다 더 빠른 성능
- **정적 높이가 아닌 동적 높이 아이템**에도 최적화
- Shopify에서 개발한 고성능 리스트 컴포넌트
- 대량의 데이터를 효율적으로 처리

---

### 내 위치 지도에 찍기

#### 필요한 패키지

```bash
npx expo install expo-maps expo-location
```

#### expo-maps

- React Native에서 지도를 사용하기 위한 Expo 패키지
- iOS와 Android 모두 지원
- 플랫폼별로 다른 지도 제공:
  - **iOS**: Apple Maps 사용
  - **Android**: Google Maps 사용

#### Google Cloud API Key

- **Android**: Google Maps를 사용하기 위해 API Key 필요
- **iOS**: Google Maps를 사용하려면 API Key 필요 (선택사항)
- Google Cloud Console에서 API Key 발급
- `app.json`에 API Key 설정:
  ```json
  {
    "expo": {
      "android": {
        "config": {
          "googleMaps": {
            "apiKey": "YOUR_API_KEY"
          }
        }
      },
      "ios": {
        "config": {
          "googleMaps": {
            "apiKey": "YOUR_API_KEY"
          }
        }
      }
    }
  }
  ```

#### AppleMaps

- iOS에서 기본으로 사용되는 지도
- `expo-maps`의 `AppleMaps.View` 컴포넌트 사용
- API Key 불필요 (iOS 기본 제공)

#### GoogleMaps

- Android에서 기본으로 사용되는 지도
- iOS에서도 사용 가능 (API Key 필요)
- `expo-maps`의 `GoogleMaps.View` 컴포넌트 사용
- Google Cloud API Key 필요

#### expo-location

- 현재 위치 정보를 가져오는 패키지
- `getCurrentPositionAsync()`: 현재 위치 가져오기
- `requestForegroundPermissionsAsync()`: 위치 권한 요청
- `getForegroundPermissionsAsync()`: 위치 권한 상태 확인

#### app.json 권한 요청

**iOS** (`app.json`):
```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSLocationWhenInUseUsageDescription": "현재 위치를 지도에 표시하기 위해서 위치정보가 필요합니다."
      }
    }
  }
}
```

**Android** (`app.json`):
```json
{
  "expo": {
    "android": {
      "permissions": [
        "android.permission.ACCESS_FINE_LOCATION",
        "android.permission.ACCESS_COARSE_LOCATION"
      ]
    }
  }
}
```

또는 `expo-maps` 플러그인 설정:
```json
{
  "expo": {
    "plugins": [
      [
        "expo-maps",
        {
          "requestLocationPermission": true,
          "locationPermission": "$(PRODUCT_NAME) 위치 정보 사용 권한 허용 요청"
        }
      ]
    ]
  }
}
```

#### Marker Coordinate

- 지도에 마커를 표시하여 특정 위치 표시
- `AppleMaps.Marker` 또는 `GoogleMaps.Marker` 컴포넌트 사용
- `coordinate` prop으로 위도/경도 설정
- 현재 위치를 마커로 표시하려면 `expo-location`으로 위치 정보를 가져온 후 사용

---

### expo-image-picker로 이미지 기능 구현하기

#### 필요한 패키지

```bash
npx expo install expo-image-picker
```

#### iOS & Android 권한 설정

**app.json - plugins**

`app.json`의 `plugins` 배열에 `expo-image-picker` 설정 추가:

```json
{
  "expo": {
    "plugins": [
      [
        "expo-image-picker",
        {
          "photosPermission": "사진 허용을 해주세요.",
          "cameraPermission": "카메라 사용 권한이 필요합니다."
        }
      ]
    ]
  }
}
```

**iOS 추가 설정** (`app.json`):
```json
{
  "expo": {
    "ios": {
      "infoPlist": {
        "NSPhotoLibraryUsageDescription": "사진을 선택하기 위해 갤러리 접근 권한이 필요합니다.",
        "NSCameraUsageDescription": "사진을 촬영하기 위해 카메라 사용 권한이 필요합니다."
      }
    }
  }
}
```

**Android 추가 설정** (`app.json`):
```json
{
  "expo": {
    "android": {
      "permissions": [
        "android.permission.READ_EXTERNAL_STORAGE",
        "android.permission.CAMERA"
      ]
    }
  }
}
```

#### 갤러리에서 이미지 가져오기

**launchImageLibraryAsync**

갤러리에서 이미지를 선택하는 함수

#### 카메라로 직접 사진 촬영하기

**launchCameraAsync**

카메라를 열어서 직접 사진을 촬영하는 함수

#### 선택한 이미지 화면에 표시 및 삭제하기

**image URI**




---

### Patch Package

#### 개념

- `node_modules`의 패키지를 수정할 때 사용
- 패치 파일을 만들어서 프로젝트에 포함
- `postinstall` 스크립트로 자동 적용

#### 사용법

```bash
# 패키지 수정 후
npx patch-package 패키지명

# package.json에 postinstall 스크립트 추가
"postinstall": "patch-package"
```

---

### Toss Payment

#### 결제 시스템 연동

- 토스페이먼츠 API 연동
- 서버 사이드에서 결제 검증 필요

---

### 기타 기능 구현

#### Splash Screen

**초기 화면 구현**

앱 시작 시 표시되는 스플래시 스크린을 커스터마이징할 수 있습니다.

**animated(opacity, scale)**

애니메이션을 사용하여 스플래시 스크린을 구현:


#### Expo WebBrowser

**내부 브라우저(팝업창)**

- **앱 전체를 덮는 모달팝업 형태**
- 시스템 브라우저를 앱 내에서 모달로 표시
- 사용자가 앱을 벗어나지 않고 웹 콘텐츠 확인 가능
- `expo-web-browser` 패키지 사용

**사용법**:
```typescript
import * as WebBrowser from 'expo-web-browser';

const openBrowser = async () => {
  await WebBrowser.openBrowserAsync('https://expo.dev');
};
```

**특징**:
- 앱 위에 모달 형태로 표시
- 닫기 버튼으로 쉽게 닫을 수 있음
- 앱 내에서 웹 콘텐츠를 확인할 수 있음

#### react-native-webview

**인앱 브라우저(화면 끼워 넣기)**

- **앱의 일부로 렌더링됨**
- 컴포넌트처럼 화면에 직접 삽입
- 앱의 레이아웃 일부로 사용 가능
- `react-native-webview` 패키지 사용

**설치**:
```bash
npx expo install react-native-webview
```

**사용법**:
```typescript
import { WebView } from 'react-native-webview';

<WebView 
  source={{ uri: 'https://expo.dev' }}
  style={{ flex: 1 }}
/>
```

**특징**:
- 앱 화면의 일부로 렌더링
- 다른 컴포넌트와 함께 배치 가능
- 네비게이션 바, 헤더 등과 함께 사용 가능
- JavaScript와 Native 간 통신 가능 (`onMessage`, `injectedJavaScript`)

**차이점**:
- **Expo WebBrowser**: 모달 팝업 형태, 앱 전체를 덮음
- **react-native-webview**: 컴포넌트 형태, 앱의 일부로 렌더링

---

### 푸시 알림 기능 구현하기

#### expo-notifications 설치

```bash
npx expo install expo-notifications
```

#### Expo Notifications

**Remote**

- 원격 서버에서 푸시 알림 전송
- **Dev Build + 실제 기기 필요**
- 백엔드에서 Expo Push Service로 요청 보내기
- `ExpoPushToken`을 서버에 전송하여 알림 수신 가능

**Local**

- 앱 내에서 직접 알림 스케줄링
- 권한 필요
- Expo Go에서도 가능
- 원하는 시간에 기기 알림을 보낼 수 있음
- `scheduleNotificationAsync()` 사용

#### Firebase

**google-services.json**

- Android에서 Firebase를 사용하기 위한 설정 파일
- Firebase Console에서 프로젝트 생성 후 다운로드
- 프로젝트 루트에 `google-services.json` 파일 배치
- `app.json`에 설정:
  ```json
  {
    "expo": {
      "android": {
        "googleServicesFile": "./google-services.json"
      }
    }
  }
  ```

**GoogleService-Info.plist**

- iOS에서 Firebase를 사용하기 위한 설정 파일
- Firebase Console에서 iOS 앱 추가 후 다운로드
- `ios/프로젝트명/GoogleService-Info.plist` 경로에 배치
- Xcode 프로젝트에 추가 필요

#### iOS APNs 키 설정

- Apple Developer 계정에서 APNs 키 생성
- `.p8` 형식의 키 파일 다운로드
- `expo.dev`에서 Project > Configuration > Credentials에 업로드
- 또는 EAS Build 시 자동으로 설정 가능
- **유료 Apple Developer 계정 필요** (무료 계정으로는 불가능)

#### Expo

**eas build**

- EAS Build를 사용하여 푸시 알림이 활성화된 앱 빌드
- `app.json`에 푸시 알림 설정 추가:
  ```json
  {
    "expo": {
      "extra": {
        "eas": {
          "projectId": "your-project-id"
        },
        "featureFlags": {
          "enablePushNotifications": true
        }
      }
    }
  }
  ```
- 빌드 명령어:
  ```bash
  eas build --platform ios --profile production
  eas build --platform android --profile production
  ```
- **실제 기기에서만 테스트 가능** (시뮬레이터/에뮬레이터 불가)

#### Expo Push Service 제한

- 초당 600 제한량
- `ExpoPushToken`은 안드로이드의 경우 앱 재설치 시마다 갱신되고, iOS의 경우는 앱 재설치 후에도 바뀌지 않음

---

### 디버깅

#### 디버깅 방법

- Android Studio Logcat에서 `my-react-native-app`로 검색해서 에러 메시지 확인
- iOS라면 Xcode 실행 시 에러 메시지 확인 가능

---

### Expo Modules

#### Expo Module API

- Expo에 네이티브 기능을 추가하는 API
- npm에서 찾아도 없을 때 직접 만들어보자!
- 커스텀 네이티브 모듈 개발

---

### EAS 배포

#### EAS Build

- 클라우드에서 빌드를 하고 빌드 결과물을 저장해두는 것
- 나중에 다른 기기 및 팀원끼리도 공유 가능
- EAS에 회원가입 필요

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile development
```

#### 빌드 프로파일

- **development**: 개발용 빌드
- **preview**: 내부 배포용 (APK/AAB)
- **production**: 스토어 배포용

#### EAS Submit

- 스토어에 직접 제출

#### EAS Update

- 업데이트 발생 시 앱에서 자동으로 알아차려 업데이트 가능
- JS단 업데이트만 가능 (스타일, 이미지 등 포함)
- 네이티브 단은 업데이트 시 스토어 제출 후 심사 필요

```bash
eas update --channel preview --message "fix: react-logo location"
```

- `expo-updates` 라이브러리로 앱 내에서 업데이트 여부 체크 가능
- EAS에서 main 브랜치에 push할 때 자동으로 빌드되게 만들 수 있음
- 롤백 빠르게 가능


#### Expo Orbit

- 빠르게 EAS 빌드를 원하는 기기에 설치해서 실행할 수 있음
- 나중에 EAS Update 내용도 쉽게 적용 가능

---

## 참고 자료

- [Expo 공식 문서](https://docs.expo.dev/)
- [React Native 공식 문서](https://reactnative.dev/)
- [Expo Router 문서](https://docs.expo.dev/router/introduction/)
- [EAS Build 문서](https://docs.expo.dev/build/introduction/)
- [EAS Update 문서](https://docs.expo.dev/eas-update/introduction/)

---

## 프로젝트 구조

```
my-react-native-app/
├── app/                    # Expo Router 파일 기반 라우팅
│   ├── (tabs)/            # 탭 내비게이션
│   └── users/
│       └── [id].tsx      # 동적 라우팅
├── components/            # 재사용 가능한 컴포넌트
├── hooks/                 # 커스텀 훅
├── store/                 # 상태 관리 (Zustand)
├── api/                   # API 관련 코드
├── utils/                 # 유틸리티 함수
├── assets/                # 이미지, 폰트 등
├── app.json              # Expo 설정
└── eas.json              # EAS 빌드 설정
```

---

## 라이선스

이 프로젝트는 교육 목적으로 제작되었습니다.
