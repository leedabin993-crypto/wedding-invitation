// ===========================
// Kakao SDK Init
// ===========================
// 1. developers.kakao.com 에서 앱 생성
// 2. JavaScript 키를 아래 KAKAO_APP_KEY에 붙여넣기
const KAKAO_APP_KEY = 'YOUR_KAKAO_JS_KEY';

if (window.Kakao && !Kakao.isInitialized() && KAKAO_APP_KEY !== 'YOUR_KAKAO_JS_KEY') {
  Kakao.init(KAKAO_APP_KEY);
}

// ===========================
// Link Copy
// ===========================
function copyLink() {
  const url = window.location.href;
  if (navigator.clipboard) {
    navigator.clipboard.writeText(url).then(showToast).catch(fallbackCopy);
  } else {
    fallbackCopy();
  }
  function fallbackCopy() {
    const ta = document.createElement('textarea');
    ta.value = url;
    ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    try { document.execCommand('copy'); showToast(); } catch (e) {}
    document.body.removeChild(ta);
  }
}

// ===========================
// Address Copy
// ===========================
function copyAddress() {
  const addr = '서울특별시 구로구 새말로 97 신도림테크노마트';
  if (navigator.clipboard) {
    navigator.clipboard.writeText(addr).then(showAddrToast).catch(() => {});
  }
}

function showAddrToast() {
  const toast = document.getElementById('toast');
  toast.textContent = '주소가 복사되었습니다 ✓';
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
    toast.textContent = '링크가 복사되었습니다 ✓';
  }, 2600);
}

function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2600);
}

// ===========================
// Kakao Share
// ===========================
function kakaoShare() {
  if (!window.Kakao || KAKAO_APP_KEY === 'YOUR_KAKAO_JS_KEY') {
    // Kakao 키 미설정 시 링크 복사로 대체
    copyLink();
    return;
  }
  if (!Kakao.isInitialized()) Kakao.init(KAKAO_APP_KEY);
  Kakao.Share.sendDefault({
    objectType: 'feed',
    content: {
      title: '허재호 🤍 이다빈, 결혼합니다.',
      description: '2027년 4월 11일 (일) 오전 11시 · 웨딩시티 아모르홀 8층',
      imageUrl: 'https://leedabin993-crypto.github.io/wedding-invitation/images/cover-photo.png',
      link: {
        mobileWebUrl: 'https://leedabin993-crypto.github.io/wedding-invitation',
        webUrl: 'https://leedabin993-crypto.github.io/wedding-invitation',
      },
    },
    buttons: [{
      title: '청첩장 보기',
      link: {
        mobileWebUrl: 'https://leedabin993-crypto.github.io/wedding-invitation',
        webUrl: 'https://leedabin993-crypto.github.io/wedding-invitation',
      },
    }],
  });
}

// ===========================
// Heart Counter
// ===========================
const HEART_STORAGE_KEY = 'wedding_heart_clicked_2027';

function initHeart() {
  if (localStorage.getItem(HEART_STORAGE_KEY)) {
    document.getElementById('heart-wrap').classList.add('clicked');
  }
  // 저장된 카운트 표시
  const saved = localStorage.getItem('wedding_heart_count');
  if (saved) document.getElementById('heart-num').textContent = saved;
}

function handleHeartClick() {
  if (localStorage.getItem(HEART_STORAGE_KEY)) return;

  localStorage.setItem(HEART_STORAGE_KEY, '1');
  document.getElementById('heart-wrap').classList.add('clicked');

  const el = document.getElementById('heart-num');
  const current = parseInt(el.textContent) || 0;
  const next = current + 1;
  el.textContent = next;
  localStorage.setItem('wedding_heart_count', next);

  // 하트 팝 애니메이션
  el.style.transform = 'scale(1.4)';
  setTimeout(() => { el.style.transform = ''; }, 300);
}

// ===========================
// Photo Book Slider
// ===========================
const galleryPhotos = [
  'images/gallery/g1.jpg',
  'images/gallery/g2.jpg',
  'images/gallery/g3.jpg',
  'images/gallery/g4.jpg',
  'images/gallery/g5.jpg',
  'images/gallery/g6.jpg',
  'images/gallery/g7.jpg',
  'images/gallery/g8.jpg',
];

function selectPhoto(idx) {
  const mainImg = document.getElementById('gallery-main-img');
  mainImg.style.opacity = '0';
  setTimeout(() => {
    mainImg.src = galleryPhotos[idx];
    mainImg.style.opacity = '1';
  }, 150);

  document.querySelectorAll('.gallery-thumb').forEach((el, i) => {
    el.classList.toggle('active', i === idx);
  });

  const thumb = document.querySelectorAll('.gallery-thumb')[idx];
  thumb.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
}

// ===========================
// Init
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  initHeart();
});
