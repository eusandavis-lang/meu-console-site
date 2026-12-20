(()=>{
'use strict';
const rail=document.getElementById('games');
if(!rail)return;
const cover='https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg';
function update(){
 const tile=[...rail.querySelectorAll('.tile')].find(e=>e.getAttribute('aria-label')==='GTA V');
 const img=tile?.querySelector('img');
 if(img){const original=window.SAN_LOGOS?.gta;const old=img.getAttribute('src')||'';if((original&&old===original)||old.includes('console-gtav.jpg')||(!old.startsWith('data:')&&old!==cover)){img.style.objectFit='cover';img.style.padding='0';img.src=cover}}
}
new MutationObserver(update).observe(rail,{childList:true});
update();
})();
