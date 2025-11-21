#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const platform = process.env.EAS_BUILD_PLATFORM;
let googleServicesContent = process.env.GOOGLE_SERVICES_JSON_CONTENT;
const filePath = path.join(__dirname, '..', 'google-services.json');

if (platform === 'android') {
  // 환경 변수가 플레이스홀더이거나 설정되지 않은 경우 확인
  if (!googleServicesContent || 
      googleServicesContent.trim() === '' || 
      googleServicesContent.startsWith('$GOOGLE_SERVICES') ||
      googleServicesContent === '$GOOGLE_SERVICES_JSON_CONTENT') {
    
    // 기존 파일이 있으면 사용
    if (fs.existsSync(filePath)) {
      console.log('환경 변수가 설정되지 않았지만 기존 google-services.json 파일을 사용합니다.');
      console.log('파일 경로:', filePath);
      process.exit(0);
    } else {
      console.error('GOOGLE_SERVICES_JSON_CONTENT 환경 변수가 설정되지 않았고 기존 파일도 없습니다.');
      console.error('EAS 대시보드에서 환경 변수를 설정하거나 google-services.json 파일을 프로젝트 루트에 추가하세요.');
      process.exit(1);
    }
  }

  try {
    // 환경 변수가 JSON 문자열로 저장되어 있을 수 있으므로 파싱 시도
    let parsedContent;
    try {
      parsedContent = JSON.parse(googleServicesContent);
      googleServicesContent = JSON.stringify(parsedContent, null, 2);
    } catch (e) {
      // JSON 파싱 실패 - 환경 변수가 잘못된 형식일 수 있음
      console.error('환경 변수를 JSON으로 파싱할 수 없습니다:', e.message);
      console.error('환경 변수 값의 시작 부분:', googleServicesContent.substring(0, 50));
      
      // 기존 파일이 있으면 사용
      if (fs.existsSync(filePath)) {
        console.log('기존 google-services.json 파일을 사용합니다.');
        process.exit(0);
      } else {
        process.exit(1);
      }
    }
    
    // 프로젝트 루트에 파일 생성 (Expo가 prebuild 시 android/app/로 복사함)
    fs.writeFileSync(filePath, googleServicesContent, 'utf8');
    
    // JSON 유효성 검사
    JSON.parse(googleServicesContent);
    
    console.log('google-services.json 파일이 프로젝트 루트에 생성되었습니다.');
    console.log('파일 크기:', fs.statSync(filePath).size, 'bytes');
  } catch (error) {
    console.error('google-services.json 파일 생성 중 오류:', error.message);
    
    // 기존 파일이 있으면 사용
    if (fs.existsSync(filePath)) {
      console.log('기존 google-services.json 파일을 사용합니다.');
      process.exit(0);
    } else {
      process.exit(1);
    }
  }
} else {
  console.log('Android 빌드가 아니므로 google-services.json을 생성하지 않습니다.');
}

