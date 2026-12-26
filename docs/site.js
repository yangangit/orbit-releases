// ORBIT 다운로드 페이지. 공개 저장소의 최신 릴리스를 읽어 버전과 받기 주소를 채운다.
// GitHub에 닿지 못해도 처음 적힌 링크(고정 링크·릴리스 페이지)로 그대로 받을 수 있다.
export const API = 'https://api.github.com/repos/yangangit/orbit-releases/releases/latest';

export function detectOs({ ua = '', touch = 0 } = {}) {
  if (/Android/i.test(ua)) return 'android';
  if (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && touch > 1)) return 'ios';
  if (/Macintosh|Mac OS X/i.test(ua)) return 'mac';
  if (/Windows/i.test(ua)) return 'win';
  return '';
}

/** GitHub 릴리스 → { version, android, winUrl }. 모르는 값은 '' */
export function readRelease(raw) {
  const assets = Array.isArray(raw?.assets) ? raw.assets : [];
  const apk = assets.map((a) => /^ORBIT-(\d+(?:\.\d+)+)\.apk$/.exec(a?.name || '')).find(Boolean);
  const win = assets.find((a) => /^ORBIT-[\d.]+-win-x64\.zip$/.test(a?.name || ''));
  const winUrl = String(win?.browser_download_url || '');
  return {
    version: (/^v?(\d+(?:\.\d+)+)$/.exec(raw?.tag_name || '') || [])[1] || '',
    android: apk ? apk[1] : '',
    winUrl: winUrl.startsWith('https://github.com/yangangit/orbit-releases/') ? winUrl : '',
  };
}

export function newer(a, b) {
  const [x, y] = [a, b].map((v) => String(v).split('.').map(Number));
  for (let i = 0; i < Math.max(x.length, y.length); i += 1) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
  return false;
}

/** 폰 앱의 '새 앱 버전' 안내에서 왔으면(?app=지금 버전) 맨 위 글. 0은 버전을 알리지 않던 옛 앱 */
export function updateText(mine, latest) {
  if (!/^\d+(\.\d+)*$/.test(mine || '')) return null;
  if (latest && !newer(latest, mine)) return { title: '최신 버전이에요', sub: `지금 쓰는 ORBIT 앱은 ${mine}이에요.`, current: true };
  return {
    title: latest ? `새 앱 버전 ${latest}` : '새 앱 버전',
    sub: `${mine === '0' ? '' : `지금 쓰는 버전은 ${mine}이에요. `}지우지 말고 덮어 설치하면 연결이 그대로 남아요.`,
    current: false,
  };
}

function start() {
  const $ = (id) => document.getElementById(id);
  const text = (id, v) => { $(id).textContent = v; };
  const os = detectOs({ ua: navigator.userAgent, touch: navigator.maxTouchPoints });
  const mine = new URLSearchParams(location.search).get('app') || '';
  const root = document.documentElement;
  root.dataset.os = os;

  const paint = (rel) => {
    const up = os === 'android' ? updateText(mine, rel.android) : null;
    if (up) {
      root.dataset.update = up.current ? 'current' : 'new';
      text('title', up.title);
      text('sub', up.sub);
    }
    if (rel.android) text('v-android', rel.android);
    if (rel.version) for (const id of ['v-mac', 'v-win']) text(id, rel.version);
    if (rel.winUrl) for (const a of document.querySelectorAll('[data-win]')) a.href = rel.winUrl;
    const v = os === 'android' ? rel.android : rel.version;
    if (v && os !== 'ios') text('v-hero', `버전 ${v}`);
  };
  paint({ version: '', android: '', winUrl: '' });
  fetch(API, { headers: { Accept: 'application/vnd.github+json' } })
    .then((r) => (r.ok ? r.json() : null))
    .then((raw) => { if (raw) paint(readRelease(raw)); })
    .catch(() => {});

  for (const b of document.querySelectorAll('[data-copy]')) {
    const label = b.textContent;
    b.addEventListener('click', async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(b.dataset.copy === 'url' ? location.origin + location.pathname : $('mac-cmd').textContent); } catch { ok = false; }
      b.textContent = ok ? '복사됨' : '복사 실패';
      setTimeout(() => { b.textContent = label; }, 1800);
    });
  }
}

if (typeof document !== 'undefined') start();
