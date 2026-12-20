/* Detalhes PS5 opcionais: usa apenas nome, arte e nota já presentes na biblioteca. */
(function () {
  'use strict';
  var id = 'mc-ps5-details-v5';
  function init() {
    var body = document.body, games = document.getElementById('games');
    var play = document.getElementById('play'), actions = document.querySelector('.details .actions');
    if (!body || !games || !play || !actions || document.getElementById(id)) return;

    var button = document.createElement('button');
    button.type = 'button'; button.className = 'action subtle mc-ps5-details-trigger';
    button.textContent = 'Detalhes'; button.setAttribute('aria-haspopup', 'dialog');
    actions.appendChild(button);

    var screen = document.createElement('section');
    screen.id = id; screen.className = 'mc-ps5-details'; screen.hidden = true;
    screen.setAttribute('role', 'dialog'); screen.setAttribute('aria-modal', 'true');
    screen.setAttribute('aria-labelledby', id + '-title');
    screen.innerHTML = '<div class="mc-ps5-details__backdrop" aria-hidden="true"></div>' +
      '<div class="mc-ps5-details__content"><header class="mc-ps5-details__header"><span>MEU CONSOLE <span aria-hidden="true">/</span> PS5</span>' +
      '<button class="mc-ps5-details__close" type="button" aria-label="Voltar à biblioteca">Voltar</button></header>' +
      '<div class="mc-ps5-details__hero"><p class="mc-ps5-details__eyebrow">JOGO DA BIBLIOTECA</p><h1 id="' + id + '-title"></h1>' +
      '<div class="mc-ps5-details__actions"><button class="mc-ps5-details__play" type="button">▶ &nbsp; Jogar</button>' +
      '<button class="mc-ps5-details__back-button" type="button">Voltar à biblioteca</button></div></div>' +
      '<div class="mc-ps5-details__cards"><section class="mc-ps5-details__about"><h2>Sua atividade</h2><p>Informações não disponíveis.</p></section>' +
      '<section class="mc-ps5-details__about" aria-labelledby="' + id + '-about-title"><h2 id="' + id + '-about-title">Sobre o jogo</h2><p class="mc-ps5-details__note"></p></section>' +
      '<section class="mc-ps5-details__about"><h2>Detalhes do jogo</h2><p class="mc-ps5-details__game-name"></p><p>Da sua biblioteca</p></section></div></div>';
    body.appendChild(screen);
    var closeButton = screen.querySelector('.mc-ps5-details__close');
    var backButton = screen.querySelector('.mc-ps5-details__back-button');
    var playButton = screen.querySelector('.mc-ps5-details__play');
    var title = screen.querySelector('h1'), note = screen.querySelector('.mc-ps5-details__note');
    var art = screen.querySelector('.mc-ps5-details__backdrop');
    var open = false, returnFocus = null, artGeneration = 0;
    var main = document.querySelector('main'), oldInert = false;

    function selectedTile() {
      var tile = games.querySelector('.tile.selected');
      if (!tile || tile.classList.contains('add-cover') || /adicionar apps|adicionar jogo/i.test(tile.getAttribute('aria-label') || tile.textContent || '')) return null;
      return tile;
    }
    function wallpaperUrl() {
      var raw = getComputedStyle(body).getPropertyValue('--mc-ps5-wallpaper').trim();
      var match = /^url\(["']?(.*?)["']?\)$/i.exec(raw);
      return match && match[1] ? match[1] : '';
    }
    function setArt(tile) {
      art.style.backgroundImage = '';
      var candidates = [wallpaperUrl(), tile.querySelector('.cover img') && tile.querySelector('.cover img').currentSrc,
        tile.querySelector('.cover img') && tile.querySelector('.cover img').src].filter(Boolean);
      var i = 0, generation = ++artGeneration;
      function tryNext() {
        if (i >= candidates.length) return;
        var url = candidates[i++], image = new Image();
        image.onload = function () { if (!open || generation !== artGeneration) return; art.style.backgroundImage = 'linear-gradient(90deg,rgba(7,10,16,.82),rgba(7,10,16,.23)),linear-gradient(0deg,rgba(7,10,16,.88),transparent 62%),url(' + JSON.stringify(url) + ')'; };
        image.onerror = tryNext; image.src = url;
      }
      tryNext();
    }
    function refreshTrigger() {
      button.hidden = !body.classList.contains('mc-mode-ps5') || !selectedTile();
    }
    function close() {
      if (!open) return;
      open = false; artGeneration++; screen.hidden = true;
      if (main) main.inert = oldInert;
      if (returnFocus && returnFocus.isConnected) returnFocus.focus({preventScroll:true});
      returnFocus = null;
    }
    function show() {
      if (!body.classList.contains('mc-mode-ps5')) return;
      var tile = selectedTile(); if (!tile) return;
      returnFocus = button; title.textContent = tile.getAttribute('aria-label') || tile.querySelector('.tile-title')?.textContent || 'Jogo';
      screen.querySelector('.mc-ps5-details__game-name').textContent = title.textContent;
      var info = document.getElementById('gameInfo');
      note.textContent = info && info.textContent.trim() ? info.textContent.trim() : 'Nenhuma informação adicional cadastrada para este jogo.';
      screen.hidden = false; open = true; if (main) { oldInert = main.inert; main.inert = true; } setArt(tile); closeButton.focus({preventScroll:true});
    }
    button.addEventListener('click', show);
    closeButton.addEventListener('click', close); backButton.addEventListener('click', close);
    screen.querySelector('.mc-ps5-details__backdrop').addEventListener('click', close);
    playButton.addEventListener('click', function () {
      close();
      /* Dispara o atalho real e seus handlers sem reescrever URL ou armazenamento. */
      if (!play.hidden && getComputedStyle(play).display !== 'none' && (play.getAttribute('href') || '#') !== '#') play.click();
    });
    document.addEventListener('keydown', function (event) {
      if (!open) return;
      if (event.key !== 'Tab' && event.key !== 'Escape') { event.stopImmediatePropagation(); return; }
      if (event.key === 'Escape') { event.preventDefault(); event.stopImmediatePropagation(); close(); return; }
      if (event.key === 'Tab') {
        event.preventDefault(); event.stopImmediatePropagation();
        var controls = [playButton, backButton, closeButton], at = controls.indexOf(document.activeElement);
        controls[(at + (event.shiftKey ? controls.length - 1 : 1)) % controls.length].focus();
      }
    }, true);
    new MutationObserver(function () {
      if (!body.classList.contains('mc-mode-ps5')) close();
      else if (open && !selectedTile()) close();
      refreshTrigger();
    }).observe(body, {attributes:true, attributeFilter:['class']});
    new MutationObserver(function () {
      if (open && !body.classList.contains('mc-mode-ps5')) close();
      refreshTrigger();
    }).observe(games, {subtree:true, childList:true, attributes:true, attributeFilter:['class','aria-label']});
    refreshTrigger();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
