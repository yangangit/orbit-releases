#!/bin/bash
set -euo pipefail

if [ "$(uname -s)" != "Darwin" ]; then
  echo "현재 ORBIT 자동 설치는 macOS만 지원해요." >&2
  exit 1
fi

REPO="yangangit/orbit-releases"
LATEST_URL="https://github.com/${REPO}/releases/latest/download/latest.json"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "ORBIT 최신 버전을 확인하는 중..."
curl -fsSL "$LATEST_URL" -o "$TMP/latest.json"

VERSION="$(plutil -extract version raw -o - "$TMP/latest.json")"
ZIP_URL="$(plutil -extract zip.url raw -o - "$TMP/latest.json")"
ZIP_SHA="$(plutil -extract zip.sha256 raw -o - "$TMP/latest.json" 2>/dev/null || true)"

echo "ORBIT v${VERSION} 다운로드 중..."
curl -fL --progress-bar "$ZIP_URL" -o "$TMP/ORBIT.zip"

if [ -n "$ZIP_SHA" ]; then
  ACTUAL_SHA="$(shasum -a 256 "$TMP/ORBIT.zip" | awk '{print $1}')"
  if [ "$ACTUAL_SHA" != "$ZIP_SHA" ]; then
    echo "다운로드 파일 검증(SHA-256)에 실패했어요. 다시 시도해 주세요." >&2
    exit 1
  fi
fi

echo "압축을 풀고 설치를 진행해요..."
/usr/bin/ditto -x -k "$TMP/ORBIT.zip" "$TMP/unpacked"

if [ ! -f "$TMP/unpacked/ORBIT/install.command" ]; then
  echo "설치 파일(install.command)을 찾지 못했어요." >&2
  exit 1
fi

bash "$TMP/unpacked/ORBIT/install.command"
