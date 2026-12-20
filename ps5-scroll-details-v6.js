/* Detalhes contínuos do PS5: conteúdo abaixo da home, sem botão ou modal. */
(function () {
  'use strict';
  var id = 'mc-ps5-scroll-details-v6';
  function init() {
    var body = document.body;
    var app = document.querySelector('main.app');
    var games = document.getElementById('games');
    if (!body || !app || !games || document.getElementById(id)) return;

    var section = document.createElement('section');
    section.id = id;
    section.className = 'mc-ps5-scroll-details-v6';
    section.setAttribute('aria-labelledby', id + '-title');
    section.hidden = true;
    section.innerHTML =
      '<div class="mc-ps5-scroll-details-v6__art" aria-hidden="true"></div>' +
      '<div class="mc-ps5-scroll-details-v6__inner">' +
        '<p class="mc-ps5-scroll-details-v6__eyebrow">MEU CONSOLE <span aria-hidden="true">/</span> PS5 · JOGO DA BIBLIOTECA</p>' +
        '<h1 id="' + id + '-title"></h1>' +
        '<div class="mc-ps5-scroll-details-v6__cards">' +
          '<section class="mc-ps5-scroll-details-v6__card"><h2>Sua atividade</h2><p>Informações não disponíveis.</p></section>' +
          '<section class="mc-ps5-scroll-details-v6__card"><h2>Sobre</h2><p class="mc-ps5-scroll-details-v6__note"></p></section>' +
          '<section class="mc-ps5-scroll-details-v6__card"><h2>Detalhes do jogo</h2><p class="mc-ps5-scroll-details-v6__game"></p><p>Da sua biblioteca</p></section>' +
        '</div>' +
        '<p class="mc-ps5-scroll-details-v6__hint">Role para cima para voltar à home do PS5.</p>' +
      '</div>';
    body.appendChild(section);

    var title = section.querySelector('h1');
    var gameName = section.querySelector('.mc-ps5-scroll-details-v6__game');
    var note = section.querySelector('.mc-ps5-scroll-details-v6__note');
    var profile = document.getElementById('mc-ps5-profile-v4');
    var lastPs5 = body.classList.contains('mc-mode-ps5');

    function profileIsOpen() {
      profile = document.getElementById('mc-ps5-profile-v4');
      return !!(profile && !profile.hidden);
    }
    function selectedGame() {
      var tile = games.querySelector('.tile.selected');
      if (!tile || tile.classList.contains('add-cover')) return null;
      var label = tile.getAttribute('aria-label') || tile.querySelector('.tile-title')?.textContent || tile.textContent || '';
      if (/adicionar\s+(apps?|jogos?)/i.test(label)) return null;
      return { tile: tile, name: label.trim() };
    }
    function refresh() {
      var current = selectedGame();
      var active = body.classList.contains('mc-mode-ps5') && !profileIsOpen() && !!current;
      section.hidden = !active;
      if (!active) return;
      title.textContent = current.name;
      gameName.textContent = current.name;
      var info = document.getElementById('gameInfo');
      note.textContent = info && info.textContent.trim() ? info.textContent.trim() : 'Nenhuma informação adicional cadastrada para este jogo.';
    }
    function syncMode() {
      var nowPs5 = body.classList.contains('mc-mode-ps5');
      if (nowPs5 !== lastPs5) {
        lastPs5 = nowPs5;
        body.classList.toggle('mc-ps5-profile-lock', nowPs5 && profileIsOpen());
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
      body.classList.toggle('mc-ps5-profile-lock', nowPs5 && profileIsOpen());
      refresh();
    }

    new MutationObserver(refresh).observe(games, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ['class', 'aria-label']
    });
    new MutationObserver(syncMode).observe(body, { attributes: true, attributeFilter: ['class'] });
    /* Perfil v4 abre/fecha pelo atributo hidden. Evita rolagem e detalhes sob o overlay. */
    var profileObserver = new MutationObserver(syncMode);
    if (profile) profileObserver.observe(profile, { attributes: true, attributeFilter: ['hidden'] });
    new MutationObserver(function () {
      var next = document.getElementById('mc-ps5-profile-v4');
      if (next && next !== profile) {
        profile = next;
        profileObserver.disconnect();
        profileObserver.observe(profile, { attributes: true, attributeFilter: ['hidden'] });
        syncMode();
      }
    }).observe(body, { childList: true });

    body.classList.toggle('mc-ps5-profile-lock', lastPs5 && profileIsOpen());
    refresh();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
