import ExpoModulesCore
import UIKit // 햅틱 API를 사용하기 위해 UIKit을 임포트합니다.

public class MyHapticModule: Module {
  public func definition() -> ModuleDefinition {
    // 모듈 이름 정의
    Name("MyHapticsModule")

    // 'trigger'라는 이름의 동기 함수를 정의합니다.
    // JS에서 'type' 문자열 (e.g., "success", "error")을 인자로 받습니다.
    Function("trigger") { (type: String) in
      // 햅틱과 같은 UI 작업은 반드시 메인 스레드에서 실행해야 합니다.
      DispatchQueue.main.async {
        switch type {
        case "success":
          // 성공 햅틱
          let generator = UINotificationFeedbackGenerator()
          generator.prepare() // 햅틱 엔진을 미리 준비시켜 딜레이를 줄임
          generator.notificationOccurred(.success)
        
        case "warning":
          // 경고 햅틱
          let generator = UINotificationFeedbackGenerator()
          generator.prepare()
          generator.notificationOccurred(.warning)

        case "error":
          // 에러 햅틱
          let generator = UINotificationFeedbackGenerator()
          generator.prepare()
          generator.notificationOccurred(.error)

        case "light":
          // 가벼운 충격
          let generator = UIImpactFeedbackGenerator(style: .light)
          generator.prepare()
          generator.impactOccurred()

        case "medium":
          // 중간 충격
          let generator = UIImpactFeedbackGenerator(style: .medium)
          generator.prepare()
          generator.impactOccurred()

        case "heavy":
          // 강한 충격
          let generator = UIImpactFeedbackGenerator(style: .heavy)
          generator.prepare()
          generator.impactOccurred()

        default:
          // 기본값 (가벼운 충격)
          let generator = UIImpactFeedbackGenerator(style: .light)
          generator.prepare()
          generator.impactOccurred()
        }
      }
    }
  }
}