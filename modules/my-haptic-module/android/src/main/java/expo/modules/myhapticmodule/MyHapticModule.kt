package expo.modules.myhapticmodule

import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition
import android.os.Vibrator
import android.os.VibrationEffect
import android.os.Build
import android.content.Context

class MyHapticModule : Module() {
  // 안드로이드 Context에 접근 (Vibrator 서비스 가져오기 위함)
  private val context: Context
    get() = appContext.reactContext ?: throw IllegalStateException("Context not available")

  // Vibrator 시스템 서비스에 접근
  // 'lateinit' 대신 'get()'을 사용하여 필요할 때 안전하게 가져옵니다.
  private val vibrator: Vibrator?
    get() = context.getSystemService(Context.VIBRATOR_SERVICE) as? Vibrator

  override fun definition() = ModuleDefinition {
    // 모듈 이름 정의
    Name("MyHapticsModule")

    // 'trigger'라는 이름의 동기 함수
    Function("trigger") { type: String ->
      // Vibrator 서비스가 사용 가능한지 확인
      vibrator?.let { vib ->
        // 안드로이드 버전에 따라 분기 (Oreo 이상은 API가 다름)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
          // Android 8.0 (Oreo) 이상
          val effect: VibrationEffect
          when (type) {
            // iOS의 UINotificationFeedbackGenerator와 유사하게 패턴을 만듭니다.
            // (대기, 진동, 대기, 진동), -1은 반복 없음을 의미
            "success" -> effect = VibrationEffect.createWaveform(longArrayOf(0, 50, 100, 50), -1)
            "warning" -> effect = VibrationEffect.createWaveform(longArrayOf(0, 100, 100, 100), -1)
            "error" -> effect = VibrationEffect.createWaveform(longArrayOf(0, 100, 50, 100, 50, 200), -1)
            
            // iOS의 UIImpactFeedbackGenerator와 유사하게 매핑
            "light" -> effect = VibrationEffect.createOneShot(50, VibrationEffect.DEFAULT_AMPLITUDE)
            "medium" -> effect = VibrationEffect.createOneShot(100, VibrationEffect.DEFAULT_AMPLITUDE)
            "heavy" -> effect = VibrationEffect.createOneShot(150, VibrationEffect.DEFAULT_AMPLITUDE)
            
            else -> effect = VibrationEffect.createOneShot(50, VibrationEffect.DEFAULT_AMPLITUDE)
          }
          vib.vibrate(effect)
        } else {
          // Android 8.0 미만 (Deprecated 방식)
          @Suppress("DEPRECATION")
          when (type) {
            "success", "light" -> vib.vibrate(50)
            "warning", "medium" -> vib.vibrate(100)
            "error", "heavy" -> vib.vibrate(150)
            else -> vib.vibrate(50)
          }
        }
      }
    }
  }
}