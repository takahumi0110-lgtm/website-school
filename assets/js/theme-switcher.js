/**
 * theme-switcher.js
 * CSS変数を用いたテーマ切り替えUI
 * data-theme 属性を <html> に付与するだけで瞬時に切り替わる
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'soccer-school-theme';
  const THEMES = ['A', 'B', 'C'];

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);

    // ボタンのアクティブ状態を更新
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === theme);
      btn.setAttribute('aria-pressed', btn.dataset.theme === theme ? 'true' : 'false');
    });
  }

  function initSwitcher() {
    // 保存済みテーマを復元（デフォルトはA）
    const saved = localStorage.getItem(STORAGE_KEY) || 'A';
    applyTheme(saved);

    // ボタンにイベントリスナー設定
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTheme(btn.dataset.theme);
      });
    });
  }

  // DOM準備完了後に初期化
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSwitcher);
  } else {
    initSwitcher();
  }

  // ハンバーガーメニュー (モバイル)
  document.addEventListener('DOMContentLoaded', function () {
    const hamburger = document.querySelector('.navbar__hamburger');
    const nav = document.querySelector('.navbar__nav');
    if (hamburger && nav) {
      hamburger.addEventListener('click', () => {
        nav.classList.toggle('open');
        hamburger.setAttribute('aria-expanded', nav.classList.contains('open'));
      });
    }

    // スクロール時ナビ背景強調
    const navbar = document.querySelector('.navbar');
    if (navbar) {
      let scrolled = false;
      window.addEventListener('scroll', () => {
        if (window.scrollY > 20 && !scrolled) {
          scrolled = true;
          navbar.style.borderBottomColor = 'rgba(255,255,255,0.15)';
        } else if (window.scrollY <= 20 && scrolled) {
          scrolled = false;
          navbar.style.borderBottomColor = '';
        }
      });
    }

    // フォーム送信（デモ用：送信をブロックしてメッセージ表示）
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
      contactForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const btn = contactForm.querySelector('.form-submit');
        const original = btn.textContent;
        btn.textContent = '✓ 送信しました（デモ）';
        btn.disabled = true;
        btn.style.opacity = '0.7';
        setTimeout(() => {
          btn.textContent = original;
          btn.disabled = false;
          btn.style.opacity = '';
          contactForm.reset();
        }, 3000);
      });
    }
  });
})();
