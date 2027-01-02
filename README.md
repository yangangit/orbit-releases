# ORBIT (오픈베타)

내 컴퓨터에 있는 Claude · Codex · Gemini에게 일을 맡기고, 한 화면에서 이어 보는 개인 AI 작업 공간이에요.
누구나 받아서 쓸 수 있어요. 가입이나 코드는 필요 없어요.

**[다운로드 페이지](https://yangangit.github.io/orbit-releases/)** · [전체 버전](https://github.com/yangangit/orbit-releases/releases)

## 준비물

- **Mac**: Apple 실리콘(M1 이후), macOS 14 이상
- **Windows**: Windows 10 · 11 (64비트)
- 쓰고 싶은 AI의 요금제 하나 이상: Claude Pro·Max, ChatGPT Plus·Pro, Google 계정(Gemini). AI 사용량은 내 요금제에서 나가요.
- 처음 켤 때 인터넷 연결

## 설치하기

### Mac

터미널 앱을 열고 아래 한 줄을 붙여 넣어 주세요.

```bash
curl -fsSL https://raw.githubusercontent.com/yangangit/orbit-releases/main/install.sh | bash
```

끝나면 ORBIT 앱이 저절로 열려요.

### Windows

1. [최신 버전](https://github.com/yangangit/orbit-releases/releases/latest)에서 `ORBIT-버전-win-x64.zip`을 받아요.
2. **압축을 먼저 풀어요.** 받은 파일을 오른쪽 클릭하고 **압축 풀기**를 눌러요. 풀지 않고 실행하면 설치되지 않아요.
3. 풀린 ORBIT 폴더의 `설치하기.bat`을 더블클릭해요.
4. "Windows의 PC 보호" 창이 뜨면 **추가 정보 → 실행**을 눌러요.

설치가 안 되면 창에 이유가 나와요. 그 화면을 캡처해 알려 주세요.

### Android 폰 (테스트 앱)

폰 앱은 컴퓨터에서 실행 중인 ORBIT에 연결해 써요. 컴퓨터에 ORBIT을 먼저 설치해 주세요. Android 8 이상에서 쓸 수 있어요.

**[Android 앱 받기](https://github.com/yangangit/orbit-releases/releases/latest/download/ORBIT-android.apk)** · 링크는 새 버전이 나와도 같아요.

1. 폰에서 위 링크를 눌러 `ORBIT-android.apk`를 받아요.
2. 받은 파일을 열어 설치해요. 앱 설치 권한을 물으면 지금 쓰는 브라우저만 허용하고, 설치한 뒤 다시 꺼 주세요.
3. 컴퓨터 ORBIT의 **설정 → 원격 연결**에서 **QR 보기**를 눌러요.
4. 폰의 기본 카메라로 QR을 찍고 **ORBIT 앱에서 열기**를 눌러요.

**설치할 때 경고가 뜰 수 있어요.** Google Play에 올리지 않은 테스트 앱이라 Google이 아직 모르는 앱으로 볼 수 있어요.

- 앱 검사를 권하면 검사한 뒤 설치해 주세요.
- 유해한 앱이라고 나오거나 설치가 차단되면 설치를 멈추고, 경고 화면을 캡처해 알려 주세요.
- Play 프로텍트는 끄지 마세요. ORBIT 설치에 필요하지 않아요.

### AI에게 맡기기

Claude Code · Codex 같은 AI에게 이 페이지 주소를 주고 **"이 주소 보고 ORBIT 설치해 줘"**라고 말해도 돼요.

> **AI 에이전트용 안내**
> 1. macOS면 위의 한 줄 명령을 실행하세요. Windows면 `https://github.com/yangangit/orbit-releases/releases/latest/download/latest.json`의 `platforms.win32`에서 `url`과 `sha256`을 읽어 받고, 해시를 확인한 뒤 압축을 풀어 `설치하기.bat`을 실행하세요.
> 2. 설치가 끝나면 ORBIT 서버가 `http://127.0.0.1:4310`에서 돌고 앱이 열립니다.
> 3. 사용자에게 "ORBIT이 열렸어요. AI를 연결하고 이름을 적으면 바로 시작할 수 있어요."라고 알려 주세요.

## 처음 켜면

1. 쓸 AI를 연결해요. 없으면 그 자리에서 설치할 수 있어요.
2. ORBIT이 부를 이름을 적어요.

"인터넷에 연결되지 않았어요"가 보이면 연결을 확인하고 **다시 시도**를 눌러 주세요. 한 번 켠 뒤에는 인터넷이 끊겨도 ORBIT이 잠기지 않아요.

## 업데이트

새 버전이 나오면 ORBIT 맨 위에 **[지금 설치]**가 떠요. 대화와 설정은 그대로 남아요.
폰 앱은 새 버전이 나오면 앱 안에 안내가 떠요. **[받기]**를 누르면 다운로드 페이지가 열려요. 지우지 않고 덮어 설치하면 돼요.

## 어떤 정보가 전해지나요

- **늘 전해지는 것**: 무작위로 만든 설치 번호, ORBIT 버전, 운영체제 버전, 마지막으로 켠 시각. 이름과 이메일은 보내지 않아요.
- **[오류 신고하기]를 눌렀을 때만**: 화면에 미리 보여 드리는 오류 내용.
- **'서비스 개선 정보 공유'에 동의했을 때만**: 공유를 켠 프로젝트의 대화와 사용 기록. 설정에서 언제든 끄고, 보낸 기록을 지울 수 있어요.

대화와 설정은 내 컴퓨터의 ORBIT 폴더에 저장돼요. 맡긴 일의 내용은 내가 연결한 AI 회사로 전해져요.

## 지우기

- **Mac**: 터미널에서 `launchctl bootout gui/$(id -u)/com.local.orbit-workspace`를 실행한 뒤 `~/ORBIT`, `~/Applications/ORBIT.app`, `~/Library/LaunchAgents/com.local.orbit-workspace.plist`를 지워요.
- **Windows**: ORBIT 폴더의 `제거하기.bat`을 더블클릭해요.
- **Android**: 다른 앱처럼 ORBIT 앱을 삭제해요.

`~/ORBIT`을 지우면 대화와 설정도 함께 지워져요.

## 사용 조건

무료로 쓸 수 있어요. 오픈소스는 아니에요.

- 개인 용도는 물론, 자기가 맡은 회사 일이나 외주 일에 혼자 쓰는 것도 괜찮아요. 회사나 단체가 여러 사람에게 설치해 쓰게 하려면 먼저 허락을 받아 주세요.
- ORBIT이나 그 일부를 그대로 또는 고쳐서 나눠 주거나 팔 수 없어요. 코드와 화면을 베껴 만든 앱도 같아요.
- ORBIT 이름과 로고를 다른 앱이나 서비스에 쓸 수 없어요.
- ORBIT이 제공하는 설정과 사용자 지정 기능으로 내 ORBIT을 바꿔 쓰는 것은 괜찮아요.

전문은 [LICENSE.txt](LICENSE.txt)에 있어요. 설치하거나 쓰면 동의한 것으로 봐요.

---

오픈베타라 바뀌거나 멈추는 기능이 있을 수 있어요. 문제가 생기면 ORBIT 안의 **[오류 신고하기]**로 알려 주세요.
