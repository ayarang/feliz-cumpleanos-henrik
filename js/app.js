'use strict';
(()=>{const {$,reduce,burst,startMusic,reelStage,resetCelebration}=window.Henrik;
const screens=['inicio','albumStage','wishStage'],titles=[null,'albumTitle','wishTitle'];let stage=0;
function show(n){const next=Math.max(0,Math.min(screens.length-1,n));if(stage===2&&next!==2)resetCelebration();stage=next;screens.forEach((id,i)=>{$(id).hidden=i!==stage;$(id).classList.remove('reveal')});$(screens[stage]).classList.add('reveal');document.body.dataset.stage=String(stage);$('stepLabel').textContent=String(stage+1).padStart(2,'0')+' / 03';$('journeyNav').hidden=stage===0;Array.from($('stepDots').children).forEach((el,i)=>el.classList.toggle('active',i===stage));$('goNext').textContent=stage===2?'↻':'›';$('goNext').setAttribute('aria-label',stage===2?'Volver al inicio':'Avanzar a la sorpresa final');reelStage(stage===1);window.scrollTo({top:0,behavior:reduce?'instant':'smooth'});if(titles[stage])$(titles[stage]).focus({preventScroll:true});}
function begin(){startMusic();$('music').classList.add('min');$('minMusic').textContent='+';show(1);burst();}
$('enter').onclick=begin;$('startText').onclick=begin;$('goBack').onclick=()=>show(stage-1);$('goNext').onclick=()=>show(stage===2?0:stage+1);document.body.dataset.stage='0';
})();
