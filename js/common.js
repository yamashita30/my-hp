/* ==========================================================================
   共通スクリプト - 株式会社縁 不動産事業HP
   ハンバーガーメニューの開閉、スクロール時のヘッダー装飾、
   現在ページのナビ強調などを担当
   ========================================================================== */

(function () {
  'use strict';

  // --- ハンバーガーメニュー開閉 ---
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('.site-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', function () {
      const isOpen = hamburger.getAttribute('aria-expanded') === 'true';
      hamburger.setAttribute('aria-expanded', String(!isOpen));
      nav.setAttribute('data-open', String(!isOpen));
    });

    // ナビ内のリンククリックでメニューを閉じる（スマホ時）
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        hamburger.setAttribute('aria-expanded', 'false');
        nav.setAttribute('data-open', 'false');
      }
    });
  }

  // --- 現在ページのナビに aria-current を付与 ---
  const currentPath = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.site-nav a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === currentPath || (currentPath === '' && href === 'index.html')) {
      a.setAttribute('aria-current', 'page');
    }
  });

  // --- スクロール時のヘッダー影付与（微妙な演出） ---
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = function () {
      if (window.scrollY > 10) {
        header.style.boxShadow = '0 4px 20px rgba(58, 55, 48, 0.08)';
      } else {
        header.style.boxShadow = 'none';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- フェードインアニメーション（スクロール連動） ---
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-in').forEach(function (el) {
    observer.observe(el);
  });
})();
