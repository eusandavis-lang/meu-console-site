(()=>{
'use strict';
const rail=document.getElementById('games'),play=document.getElementById('play');
if(!rail||!play)return;
const cover='https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/library_600x900.jpg';
const scenes=[
'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_32aa18ab3175e3002217862dd5917646d298ab6b.1920x1080.jpg?t=1765387725',
'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_2744f112fa060320d191a50e8b3a92441a648a56.1920x1080.jpg?t=1765387725',
'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_da39c16db175f6973770bae6b91d411251763152.1920x1080.jpg?t=1765387725',
'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_bd5db78286be0a7c6b2c62519099a9e27e6b06f3.1920x1080.jpg?t=1765387725',
'https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/ss_b1a1cb7959d6a0e6fcb2d06ebf97a66c9055cef3.1920x1080.jpg?t=1765387725'];
const backdrop=document.createElement('div');backdrop.className='gta-scene';backdrop.setAttribute('aria-hidden','true');
const frames=[document.createElement('img'),document.createElement('img')];
frames.forEach(img=>{img.alt='';img.className='gta-frame';backdrop.append(img)});
const shade=document.createElement('div');shade.className='gta-shade';backdrop.append(shade);document.body.prepend(backdrop);
let active=false,timer=null,version=0,index=-1,slot=0;
function next(){
 const token=version;index=(index+1)%scenes.length;const src=scenes[index],preload=new Image();
 preload.onload=()=>{if(!active||token!==version)return;slot=1-slot;const current=frames[slot],previous=frames[1-slot];current.src=src;current.classList.add('current');previous.classList.remove('current');backdrop.classList.add('ready')};
 preload.src=src;
}
function start(){if(active)return;active=true;version++;next();if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=setInterval(next,7000)}
function stop(){if(!active)return;active=false;version++;clearInterval(timer);timer=null;backdrop.classList.remove('ready');frames.forEach(f=>f.classList.remove('current'))}
function update(){
 const tile=[...rail.querySelectorAll('.tile')].find(e=>e.getAttribute('aria-label')==='GTA V');
 const img=tile?.querySelector('img');
 if(img){const original=window.SAN_LOGOS?.gta;const old=img.getAttribute('src')||'';if((original&&old===original)||old.includes('console-gtav.jpg')||(!old.startsWith('data:')&&old!==cover)){img.style.objectFit='cover';img.style.padding='0';img.src=cover}}
 if(play.getAttribute('href')==='steam://rungameid/271590')start();else stop();
}
new MutationObserver(update).observe(rail,{childList:true});
new MutationObserver(update).observe(play,{attributes:true,attributeFilter:['href']});
update();
})();