/* Meu Console: a biblioteca e os atalhos são os mesmos nos dois visuais. */
(function () {
  'use strict';
  function init() {
    if (document.querySelector('[data-mc-mode-switch]')) return;
    var profile = document.querySelector('.top .profile');
    if (!profile || !profile.parentNode) return;
    var nav = document.createElement('nav');
    nav.className = 'mc-mode-switch';
    nav.setAttribute('data-mc-mode-switch', '');
    nav.setAttribute('aria-label', 'Escolher visual do console');
    ['PS4', 'PS5'].forEach(function (label) {
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'mc-mode-tab';
      button.dataset.mode = label.toLowerCase();
      button.textContent = label;
      nav.appendChild(button);
    });
    profile.insertAdjacentElement('afterend', nav);
    function select(mode, focus) {
      document.body.classList.toggle('mc-mode-ps5', mode === 'ps5');
      nav.querySelectorAll('button').forEach(function (button) {
        var active = button.dataset.mode === mode;
        button.setAttribute('aria-pressed', String(active));
        if (active && focus) button.focus();
      });
    }
    nav.addEventListener('click', function (event) {
      var button = event.target.closest('button[data-mode]');
      if (button && nav.contains(button)) select(button.dataset.mode, false);
    });
    nav.addEventListener('keydown', function (event) {
      event.stopPropagation();
      var buttons = Array.from(nav.querySelectorAll('button'));
      var index = buttons.indexOf(document.activeElement);
      if (index < 0) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        select(buttons[(index + (event.key === 'ArrowRight' ? 1 : -1) + buttons.length) % buttons.length].dataset.mode, true);
      }
    });
    select('ps4', false);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
