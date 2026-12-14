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

function handleHeartClick(e) {
  const wrap = document.getElementById('heart-wrap');
  const rect = wrap.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  // Spawn floating hearts regardless of already-clicked state
  for (let i = 0; i < 5; i++) {
    setTimeout(() => spawnFloatHeart(cx, cy), i * 80);
  }

  if (localStorage.getItem(HEART_STORAGE_KEY)) return;
  localStorage.setItem(HEART_STORAGE_KEY, '1');
  wrap.classList.add('clicked');

  const el = document.getElementById('heart-num');
  const next = (parseInt(el.textContent) || 0) + 1;
  el.textContent = next;
  localStorage.setItem('wedding_heart_count', next);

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
// Letter scroll-driven rise
// ===========================
function initLetterRise() {
  const cover = document.getElementById('cover');
  const letter = document.getElementById('letter');
  if (!cover || !letter) return;

  // Spacer holds layout space while letter is fixed
  const spacer = document.createElement('div');
  spacer.id = 'letter-spacer';
  letter.parentNode.insertBefore(spacer, letter);

  // Show ~50% of letter card at scroll=0 (matches papite.kr reference)
  const startPercent = 50;
  let naturalH = 0;

  function update() {
    const scrollY = window.scrollY;
    const coverH = cover.offsetHeight;

    if (scrollY <= coverH) {
      if (!naturalH) naturalH = letter.offsetHeight;
      spacer.style.height = naturalH + 'px';

      const progress = scrollY / coverH;
      const ty = startPercent * (1 - progress);

      // No forced height/overflow — use natural card height for smooth transition
      letter.style.cssText = `position:fixed;top:0;left:0;width:100%;z-index:10;transform:translateY(${ty}%);`;
    } else {
      spacer.style.height = '0';
      letter.style.cssText = '';
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ===========================
// Background Music
// ===========================
let musicPlaying = false;

function toggleMusic() {
  const audio = document.getElementById('bg-music');
  const btn = document.getElementById('music-btn');
  if (!audio) return;

  if (musicPlaying) {
    audio.pause();
    musicPlaying = false;
    btn.classList.remove('playing');
  } else {
    audio.play().catch(() => {});
    musicPlaying = true;
    btn.classList.add('playing');
  }
}

// ===========================
// D-DAY Counter
// ===========================
function initDDay() {
  const el = document.getElementById('dday-num');
  if (!el) return;
  const wedding = new Date('2027-04-11');
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diff = Math.ceil((wedding - today) / (1000 * 60 * 60 * 24));
  el.textContent = diff > 0 ? `D-${diff}` : diff === 0 ? 'D-Day' : `D+${Math.abs(diff)}`;
}

// ===========================
// Parents two-phase scroll
// ===========================
function initParentsScroll() {
  const wrapper = document.getElementById('parents-wrapper');
  if (!wrapper) return;

  const phase1 = wrapper.querySelector('.parents-phase-1');
  const phase2 = wrapper.querySelector('.parents-phase-2');
  const parentsTop = wrapper.querySelector('.parents-top');
  const groomCol = document.getElementById('groom-col');
  const brideCol = document.getElementById('bride-col');
  const ringWrap = document.getElementById('ring-wrap');

  let ringAnimated = false;

  function update() {
    const rect = wrapper.getBoundingClientRect();
    const wrapperHeight = wrapper.offsetHeight;
    const viewportHeight = window.innerHeight;
    const scrolled = -rect.top;
    const maxScroll = wrapperHeight - viewportHeight;
    const p = Math.max(0, Math.min(1, scrolled / maxScroll));

    if (p >= 0.05) parentsTop.classList.add('p-visible');
    if (p >= 0.20) groomCol.classList.add('p-visible');
    if (p >= 0.35) brideCol.classList.add('p-visible');

    if (p >= 0.60) {
      phase1.classList.add('p-out');
      phase2.classList.add('p-in');
    } else {
      phase1.classList.remove('p-out');
      phase2.classList.remove('p-in');
      ringAnimated = false;
      ringWrap.classList.remove('ring-animate');
    }

    if (p >= 0.75 && !ringAnimated) {
      ringAnimated = true;
      ringWrap.classList.add('ring-animate');
    }
  }

  window.addEventListener('scroll', update, { passive: true });
  update();
}

// ===========================
// Floating hearts
// ===========================
function spawnFloatHeart(x, y) {
  const svg = `<svg width="28" height="25" viewBox="0 0 30 27" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M15 27L12.825 25.0578C5.1 18.1864 0 13.6545 0 8.09264C0 3.56076 3.63 0 8.25 0C10.86 0 13.365 1.19183 15 3.0752C16.635 1.19183 19.14 0 21.75 0C26.37 0 30 3.56076 30 8.09264C30 13.6545 24.9 18.1864 17.175 25.0725L15 27Z" fill="#2A2420"/></path></svg>`;
  const el = document.createElement('div');
  el.className = 'float-heart';
  el.innerHTML = svg;
  const spread = (Math.random() - 0.5) * 60;
  el.style.left = (x + spread - 14) + 'px';
  el.style.top = (y - 14) + 'px';
  document.body.appendChild(el);
  el.addEventListener('animationend', () => el.remove());
}

// ===========================
// Scroll Reveal
// ===========================
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => obs.observe(el));
}

// ===========================
// Init
// ===========================
document.addEventListener('DOMContentLoaded', () => {
  initHeart();
  initLetterRise();
  initParentsScroll();
  initDDay();
  initScrollReveal();
});
