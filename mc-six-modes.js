/* Troca apenas a aparência; os jogos e atalhos permanecem os mesmos. */
(function(){'use strict';
function init(){
 if(document.querySelector('[data-mc-mode-switch]'))return;
 var profile=document.querySelector('.top .profile');if(!profile||!profile.parentNode)return;
 var nav=document.createElement('nav');nav.className='mc-mode-switch';nav.setAttribute('data-mc-mode-switch','');nav.setAttribute('aria-label','Escolher visual do console');
 var modes=[['PS4','ps4',''],['PS5','ps5','mc-mode-ps5'],['Xbox 360','xbox360','mc-mode-xbox360'],['Xbox One','xboxone','mc-mode-xboxone'],['Series S','series-s','mc-mode-series-s'],['PS2','ps2','mc-mode-ps2']];
 modes.forEach(function(mode){var button=document.createElement('button');button.type='button';button.className='mc-mode-tab';button.dataset.mode=mode[1];button.textContent=mode[0];nav.appendChild(button)});
 profile.insertAdjacentElement('afterend',nav);
 function select(mode,focus){
  modes.forEach(function(item){if(item[2])document.body.classList.toggle(item[2],item[1]===mode)});
  nav.querySelectorAll('button').forEach(function(button){var active=button.dataset.mode===mode;button.setAttribute('aria-pressed',String(active));if(active&&focus){button.focus();button.scrollIntoView({block:'nearest',inline:'nearest'})}});
 }
 nav.addEventListener('click',function(event){var button=event.target.closest('button[data-mode]');if(button&&nav.contains(button))select(button.dataset.mode,false)});
 nav.addEventListener('keydown',function(event){event.stopPropagation();var buttons=Array.from(nav.querySelectorAll('button'));var index=buttons.indexOf(document.activeElement);if(index<0)return;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();select(buttons[(index+(event.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length].dataset.mode,true)}});
 select('ps4',false);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();
})();
