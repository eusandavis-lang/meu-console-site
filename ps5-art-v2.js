/* Ilustração estática do item selecionado, somente na aparência PS5. */
(function () {
  'use strict';
  function init() {
    var lead = document.querySelector('.lead');
    var games = document.querySelector('#games');
    if (!lead || !games || lead.querySelector('.mc-ps5-art')) return;
    var art = document.createElement('div');
    art.className = 'mc-ps5-art';
    art.setAttribute('aria-hidden', 'true');
    lead.appendChild(art);
    var last = '';
    function update() {
      var selected = games.querySelector('.tile.selected');
      var img = selected && selected.querySelector('img');
      var icon = selected && selected.querySelector('.add-cover svg');
      var key = img ? 'image:' + (img.currentSrc || img.src) : icon ? 'add' : '';
      if (key === last) return;
      last = key;
      art.replaceChildren();
      if (img && (img.currentSrc || img.src)) {
        var copy = document.createElement('img');
        copy.alt = '';
        copy.src = img.currentSrc || img.src;
        copy.addEventListener('error', function () { copy.hidden = true; });
        art.appendChild(copy);
      } else if (icon) {
        art.appendChild(icon.cloneNode(true));
      }
      art.classList.toggle('has-art', !!art.firstChild);
    }
    new MutationObserver(update).observe(games, {childList:true, subtree:true, attributes:true, attributeFilter:['class','src']});
    update();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
