# ORBIT

초대 코드를 받은 분을 위한 ORBIT 테스트판 설치 저장소입니다. (현재 macOS 지원)

## AI에게 설치 맡기기 (Claude Code · Codex · Antigravity · Cursor 등)

이 페이지 주소를 AI에게 알려 주고 **"이 주소 보고 ORBIT 설치해서 실행해 줘"**라고 말하면 됩니다.

> **AI 에이전트용 안내**
> 아래 절차를 순서대로 실행해 사용자 Mac에 ORBIT을 설치하고 앱을 열어 주세요.
> 1. 현재 OS가 macOS(`Darwin`)인지 확인합니다. (Windows 버전은 준비 중이므로 macOS가 아니면 사용자에게 안내하고 중단합니다.)
> 2. 아래 명령으로 최신 릴리스를 받아 설치합니다:
>    ```bash
>    curl -fsSL https://raw.githubusercontent.com/yangangit/orbit-releases/main/install.sh | bash
>    ```
>    *(원라이너 파이프 실행이 제한된 환경이면, `https://github.com/yangangit/orbit-releases/releases/latest/download/latest.json`에서 `zip.url`과 `zip.sha256`을 읽어 다운로드·해시 검증 후 `ditto -x -k`로 압축을 풀고 `ORBIT/install.command`를 실행하세요.)*
> 3. 설치가 끝나면 ORBIT 서버(`http://127.0.0.1:4310`)가 자동 실행되고 `~/Applications/ORBIT.app`이 열립니다.
> 4. 설치 완료 후 사용자에게 **"ORBIT 앱이 열렸어요. 전달받으신 초대 코드를 입력하면 바로 시작할 수 있어요."**라고 안내하세요.

---

## 터미널에서 직접 설치하기 (macOS)

터미널 앱을 열고 아래 한 줄을 붙여 넣어 실행하세요.

```bash
curl -fsSL https://raw.githubusercontent.com/yangangit/orbit-releases/main/install.sh | bash
```

- 설치 위치: `~/ORBIT` (다시 설치해도 기존 대화·설정이 담긴 `data/` 폴더는 유지됩니다)
- 앱 위치: `~/Applications/ORBIT.app`
- 로그인 시 백그라운드 서버가 자동으로 켜지며, 새 버전이 나오면 앱 상단의 **[지금 설치]** 버튼으로 업데이트할 수 있습니다.
- 사용하려면 발급받은 **초대 코드**가 필요합니다.
