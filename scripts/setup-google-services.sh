#!/bin/bash
set -e

if [ "$EAS_BUILD_PLATFORM" = "android" ] && [ -n "$GOOGLE_SERVICES_JSON_CONTENT" ]; then
  echo "$GOOGLE_SERVICES_JSON_CONTENT" > google-services.json
  echo "google-services.json 파일이 생성되었습니다."
else
  echo "Android 빌드가 아니거나 GOOGLE_SERVICES_JSON_CONTENT 환경 변수가 설정되지 않았습니다."
fi

