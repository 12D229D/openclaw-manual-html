/* ============================================================
   MAIN.JS — OpenClaw Manual
   - Buscador dinámico de comandos e índice
   - Toggle tema oscuro / claro
   - Botón "Volver arriba"
   ============================================================ */

(function () {
  'use strict';

  // ---- Restore saved theme ---- //
  const savedTheme = localStorage.getItem('openclaw-theme');
  if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  document.addEventListener('DOMContentLoaded', function () {
    // ---- Theme toggle button ---- //
    var toggle = document.getElementById('theme-toggle');
    if (!toggle) {
      toggle = document.createElement('button');
      toggle.id = 'theme-toggle';
      toggle.textContent = '🌙';
      toggle.title = 'Cambiar tema claro / oscuro';
      toggle.setAttribute('aria-label', 'Alternar modo claro y oscuro');
      toggle.style.cssText =
        'position:fixed;top:1rem;right:1rem;width:40px;height:40px;' +
        'border-radius:50%;background:var(--color-bg-elevated);' +
        'border:1px solid var(--color-border);cursor:pointer;' +
        'font-size:1.2rem;line-height:1;z-index:999;' +
        'display:flex;align-items:center;justify-content:center;' +
        'transition:background var(--transition-fast);';
      document.body.appendChild(toggle);
    }

    function updateToggleIcon() {
      var theme = document.documentElement.getAttribute('data-theme') || 'auto';
      toggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
    updateToggleIcon();

    toggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') || 'auto';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('openclaw-theme', next);
      updateToggleIcon();
    });

    // ---- Search filter functionality ---- //
    var searchInput = document.getElementById('search-input');
    if (searchInput) {
      searchInput.addEventListener('input', function (e) {
        var query = e.target.value.toLowerCase().trim();
        var cards = document.querySelectorAll('.grid .card');
        cards.forEach(function (card) {
          var text = card.textContent.toLowerCase();
          card.style.display = (query === '' || text.indexOf(query) !== -1) ? 'block' : 'none';
        });
      });
    }

    // ---- Scroll to top button ---- //
    var scrollBtn = document.createElement('button');
    scrollBtn.id = 'scroll-top';
    scrollBtn.textContent = '↑';
    scrollBtn.title = 'Volver arriba';
    scrollBtn.setAttribute('aria-label', 'Volver al inicio de la página');
    scrollBtn.style.cssText =
      'position:fixed;bottom:2rem;right:1rem;width:40px;height:40px;' +
      'border-radius:50%;background:var(--color-accent);color:#fff;' +
      'border:none;cursor:pointer;display:none;z-index:999;' +
      'font-size:1.2rem;line-height:1;box-shadow:var(--shadow-md);' +
      'transition:opacity var(--transition-fast);';
    document.body.appendChild(scrollBtn);

    window.addEventListener('scroll', function () {
      scrollBtn.style.display = window.scrollY > 400 ? 'flex' : 'none';
      scrollBtn.style.alignItems = 'center';
      scrollBtn.style.justifyContent = 'center';
    });

    scrollBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
})();