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
