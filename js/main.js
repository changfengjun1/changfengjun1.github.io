/**
 * 个人博客 — 交互脚本
 * 当前为最小化版本，预留主题切换等功能扩展
 */

(function () {
  'use strict';

  /* --- 暗色主题切换（预留，后续可配合按钮启用）--- */
  function getTheme() {
    return localStorage.getItem('blog-theme') || 'auto';
  }

  function setTheme(theme) {
    localStorage.setItem('blog-theme', theme);
    applyTheme(theme);
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark');
    } else if (theme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      document.documentElement.removeAttribute('data-theme');
      /* 跟随系统 prefers-color-scheme */
    }
  }

  /* 启动时应用保存的主题 */
  applyTheme(getTheme());

  /* 暴露到全局，方便后续添加按钮时使用 */
  window.__blogTheme = { get: getTheme, set: setTheme };

  /* --- 高亮当前页面导航链接 --- */
  function highlightNav() {
    var links = document.querySelectorAll('.navbar-links a');
    var currentPath = window.location.pathname;
    var i;
    for (i = 0; i < links.length; i++) {
      if (currentPath.indexOf(links[i].getAttribute('href')) !== -1) {
        links[i].style.color = 'var(--color-primary)';
        links[i].style.fontWeight = '700';
      }
    }
  }

  highlightNav();

})();
