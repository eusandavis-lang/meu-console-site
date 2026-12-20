/* Tela opcional de perfil ao entrar no visual PS5. Sem contas, biblioteca ou storage. */
(function () {
  'use strict';
  var id = 'mc-ps5-profile-v4';

  function init() {
    var body = document.body;
    var app = document.querySelector('main.app');
    var nav = document.querySelector('[data-mc-mode-switch]');
    if (!body || !app || !nav || document.getElementById(id)) return;

    var overlay = document.createElement('section');
    overlay.id = id;
    overlay.className = 'mc-ps5-profile-v4';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', id + '-title');
    overlay.setAttribute('aria-describedby', id + '-hint');
    overlay.hidden = true;
    overlay.innerHTML =
      '<div class="mc-ps5-profile-v4__head"><span class="mc-ps5-profile-v4__logo" aria-label="PlayStation 5">PS5</span>' +
      '<span class="mc-ps5-profile-v4__topline">MEU CONSOLE</span></div>' +
      '<div class="mc-ps5-profile-v4__center"><h1 id="' + id + '-title">Quem está usando?</h1>' +
      '<button class="mc-ps5-profile-v4__user" type="button" aria-label="Selecionar perfil visual local S, Jogador">' +
      '<span class="mc-ps5-profile-v4__avatar" aria-hidden="true">S</span><span class="mc-ps5-profile-v4__name">Jogador</span></button>' +
      '<p id="' + id + '-hint" class="mc-ps5-profile-v4__hint">Selecione para entrar.</p></div>' +
      '<div class="mc-ps5-profile-v4__footer">' +
      '<button class="mc-ps5-profile-v4__back" type="button">Voltar ao PS4</button></div>';
    body.appendChild(overlay);

    var profileButton = overlay.querySelector('.mc-ps5-profile-v4__user');
    var backButton = overlay.querySelector('.mc-ps5-profile-v4__back');
    var open = false;
    var lastPs5 = body.classList.contains('mc-mode-ps5');
    var appWasInert = false;

    function focusMain() {
      var selected = document.querySelector('#games .tile.selected');
      var target = selected || document.querySelector('#games .tile') || nav.querySelector('[data-mode="ps5"]');
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
    }
    function show() {
      if (open || !body.classList.contains('mc-mode-ps5')) return;
      open = true;
      appWasInert = app.inert;
      app.inert = true;
      overlay.hidden = false;
      profileButton.focus({ preventScroll: true });
    }
    function dismiss() {
      if (!open) return;
      open = false;
      overlay.hidden = true;
      app.inert = appWasInert;
      focusMain();
    }
    function backToPs4() {
      if (!open) return;
      dismiss();
      var ps4 = nav.querySelector('[data-mode="ps4"]');
      if (ps4) ps4.click();
      else body.classList.remove('mc-mode-ps5');
    }
    profileButton.addEventListener('click', dismiss);
    backButton.addEventListener('click', backToPs4);
    document.addEventListener('click', function (event) {
      if (open && app.contains(event.target)) {
        event.preventDefault();
        event.stopImmediatePropagation();
      }
    }, true);

    /* Detecta somente a entrada no modo; trocar de jogo não reabre a tela. */
    new MutationObserver(function () {
      var nowPs5 = body.classList.contains('mc-mode-ps5');
      if (nowPs5 === lastPs5) return;
      lastPs5 = nowPs5;
      if (nowPs5) show();
      else if (open) dismiss();
    }).observe(body, { attributes: true, attributeFilter: ['class'] });

    /* Mantém teclado/controle dentro da tela e dá saída direta para PS4. */
    document.addEventListener('keydown', function (event) {
      if (!open) return;
      event.stopImmediatePropagation();
      if (event.key === 'Escape') {
        event.preventDefault();
        backToPs4();
      } else if (event.key === 'Tab') {
        event.preventDefault();
        (document.activeElement === profileButton ? backButton : profileButton).focus();
      } else if (event.key === 'Enter' || event.key === ' ') {
        if (document.activeElement === profileButton || document.activeElement === backButton) {
          event.preventDefault();
          document.activeElement.click();
        }
      }
    }, true);

    /* Se o script for carregado já em PS5, trate como entrada inicial. */
    if (lastPs5) show();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
