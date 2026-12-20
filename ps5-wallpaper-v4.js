/* Fundo estático opcional para a tela PS5, sem alterar jogos ou atalhos. */
(function () {
  'use strict';
  function init() {
    var body = document.body;
    var play = document.querySelector('#play');
    var games = document.querySelector('#games');
    if (!body || !play || !games) return;
    var seq = 0, current = '';
    function update() {
      var active = body.classList.contains('mc-mode-ps5');
      var href = play.getAttribute('href') || '';
      var appId = '';
      if (href.toLowerCase() === 'ms-xbl-76c26bc7://') appId = '945360';
      else if (href.toLowerCase().indexOf('origin.ofr.50.0005888') >= 0) appId = '3405690';
      else {
        var steam = /^steam:\/\/rungameid\/(\d{1,12})(?:[/?#]|$)/i.exec(href);
        if (steam) appId = steam[1];
      }
      var next = active && appId ? appId : '';
      if (next === current) return;
      current = next;
      var token = ++seq;
      body.style.removeProperty('--mc-ps5-wallpaper');
      if (!next) return;
      var url = next === '271590' ? 'https://archive.org/download/gta_wallpapers/Wallpaper/v_trevorfranklinmichael_2880x1800.jpg' : 'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/' + next + '/library_hero.jpg';
      var image = new Image();
      image.onload = function () {
        if (token === seq && body.classList.contains('mc-mode-ps5')) body.style.setProperty('--mc-ps5-wallpaper', 'url("' + url + '")');
      };
      image.onerror = function () {
        if (token === seq) body.style.removeProperty('--mc-ps5-wallpaper');
      };
      image.src = url;
    }
    new MutationObserver(update).observe(body, {attributes:true, attributeFilter:['class']});
    new MutationObserver(update).observe(play, {attributes:true, attributeFilter:['href']});
    new MutationObserver(update).observe(games, {subtree:true,childList:true,attributes:true,attributeFilter:['class']});
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
