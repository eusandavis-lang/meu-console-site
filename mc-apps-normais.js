/* Atalho independente de app web para o Meu Console.
   Carregue este arquivo depois do script principal da biblioteca.
   Não altera jogos, perfis, atalhos nem localStorage. */
(function () {
  'use strict';

  var marker = '__mcAppsNormaisSpotifyLoaded';
  if (window[marker]) return;
  window[marker] = true;

  var cardId = 'mc-normal-app-spotify';
  var styleId = 'mc-normal-apps-styles';
  var spotifyUrl = 'https://open.spotify.com/';

  function addStyles() {
    if (document.getElementById(styleId)) return;
    var style = document.createElement('style');
    style.id = styleId;
    style.textContent = [
      '.mc-normal-app-card{flex:0 0 clamp(155px,16.3vw,238px);width:clamp(155px,16.3vw,238px);min-width:0;display:block;color:#fff;text-decoration:none;font:inherit}',
      '.mc-normal-app-cover{aspect-ratio:1;position:relative;display:grid;place-items:center;overflow:hidden;border:3px solid transparent;background:radial-gradient(circle at 50% 44%,#204f42,#092d36 72%);box-shadow:0 7px 20px #00194255;transition:transform .18s,box-shadow .18s,border-color .18s}',
      '.mc-normal-app-card:hover .mc-normal-app-cover,.mc-normal-app-card:focus-visible .mc-normal-app-cover{border-color:#fff;transform:scale(1.035);box-shadow:0 0 0 2px #bfeaff77,0 8px 26px #00245480}',
      '.mc-normal-app-card:focus-visible{outline:0}',
      '.mc-normal-app-logo{width:54%;height:54%;display:block}',
      '.mc-normal-app-title{padding:13px 3px 0;overflow:hidden;color:#fff;font-size:15px;white-space:nowrap;text-overflow:ellipsis}',
      '.mc-normal-app-kind{display:block;padding:3px 3px 0;color:#c4dcf3;font-size:11px;letter-spacing:.08em;text-transform:uppercase}',
      '@media(max-width:600px){.mc-normal-app-card{flex-basis:145px;width:145px}}'
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
  }

  function makeCard() {
    var link = document.createElement('a');
    link.id = cardId;
    link.className = 'mc-normal-app-card';
    link.href = spotifyUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', 'Spotify — abrir o aplicativo web em uma nova aba');
    link.title = 'Abrir Spotify na web em uma nova aba';

    var cover = document.createElement('span');
    cover.className = 'mc-normal-app-cover';
    cover.setAttribute('aria-hidden', 'true');
    cover.innerHTML = '<svg class="mc-normal-app-logo" viewBox="0 0 100 100" focusable="false"><circle cx="50" cy="50" r="48" fill="#1ed760"/><path d="M25 40c17-5 36-3 51 6M29 51c14-4 30-2 43 5M33 62c12-3 24-1 35 4" fill="none" stroke="#102b21" stroke-width="6" stroke-linecap="round"/></svg>';

    var title = document.createElement('span');
    title.className = 'mc-normal-app-title';
    title.textContent = 'Spotify';
    var kind = document.createElement('span');
    kind.className = 'mc-normal-app-kind';
    kind.textContent = 'App web';

    link.appendChild(cover);
    link.appendChild(title);
    link.appendChild(kind);
    // Keep the existing game-key handler from treating this link as a game tile.
    link.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopPropagation();
    });
    return link;
  }

  function attachToRail(rail) {
    addStyles();
    var card = document.getElementById(cardId) || makeCard();
    function keepCardVisible() {
      if (!rail.contains(card)) rail.insertBefore(card, rail.children[1] || null);
    }
    keepCardVisible();
    // The library renderer replaces rail children. Restore only this isolated
    // anchor after a render; it is not a .tile and never enters the game array.
    if (window.MutationObserver) {
      var observer = new MutationObserver(keepCardVisible);
      observer.observe(rail, { childList: true });
    }
  }

  function start() {
    var rail = document.getElementById('games');
    if (rail) {
      attachToRail(rail);
      return;
    }
    if (!window.MutationObserver) return;
    var observer = new MutationObserver(function () {
      var found = document.getElementById('games');
      if (!found) return;
      observer.disconnect();
      attachToRail(found);
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start, { once: true });
  } else {
    start();
  }
}());
