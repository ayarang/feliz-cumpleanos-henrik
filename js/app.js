'use strict';
(()=>{const {$,reduce}=window.Henrik;
const {burst,startMusic}=window.Henrik;
function reveal(){startMusic();if(!$('story').hidden){$('mensaje').scrollIntoView({behavior:reduce?'instant':'smooth'});return}$('story').hidden=false;$('story').classList.add('reveal');burst();$('mensaje').scrollIntoView({behavior:reduce?'instant':'smooth'});$('story-title').focus({preventScroll:true})}
$('enter').onclick=reveal;$('blow').onclick=()=>{$('cake').classList.add('out');$('wish').hidden=false;$('blow').disabled=true;burst()};$('celebrate').onclick=burst;
})();
