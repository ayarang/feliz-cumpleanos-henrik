'use strict';
(()=>{const {$,reduce}=window.Henrik;
const photos=[['01','Un día de playa'],['02','Una salida con los compañeros'],['03','La aventura en la arena'],['04','Al lado del mar'],['05','Un momento bajo el sol'],['06','De etiqueta'],['07','Un paseo para recordar'],['08','Entre caminos y conversaciones'],['09','Una foto para el recuerdo']];const src=n=>`assets/${n}.webp`;

let current=0;photos.forEach(([n,label],i)=>{const b=document.createElement('button');b.className='photo';const im=document.createElement('img');im.src=src(n);im.alt=label;im.loading='lazy';const cap=document.createElement('span');cap.dataset.n=n;cap.textContent=label;b.append(im,cap);b.onclick=()=>{current=i;showPhoto();$('lightbox').showModal()};$('gallery').append(b)});
function showPhoto(){const [n,label]=photos[current];$('bigPhoto').src=src(n);$('bigPhoto').alt=label;$('photo-title').textContent=label;$('photo-count').textContent=`${current+1} / ${photos.length}`}
function step(n){current=(current+n+photos.length)%photos.length;showPhoto()}
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);$('closePhoto').onclick=()=>$('lightbox').close();$('lightbox').addEventListener('keydown',e=>{if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').close()});
})();
