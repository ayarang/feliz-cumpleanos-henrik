'use strict';
(()=>{const {$,reduce}=window.Henrik;
for(let i=0;i<52;i++){let a=document.createElement('i');a.style.cssText=`left:${(i*67%100)}%;top:${(i*41%100)}%;animation-delay:-${i%8/2}s;opacity:${.25+(i%5)*.13}`;$('stars').append(a)}

function burst(){if(reduce)return;for(let i=0;i<70;i++){const a=document.createElement('i');a.style.cssText=`left:${Math.random()*100}%;background:${['#d7efff','#2f7bff','#7fe4ff','#ffffff','#ffd67d'][i%5]};--x:${Math.random()*220-110}px;animation-delay:${Math.random()*.65}s`;$('confetti').append(a);setTimeout(()=>a.remove(),3700)}}

window.Henrik.burst=burst;
})();
