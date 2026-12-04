'use strict';
(()=>{const {$,reduce}=window.Henrik;
const videoId='SCYE218U6Ig';
const clipStart=110, clipEnd=150; // 1:50–2:30; final provisional, ajustable
let musicStarted=false, ytPlayer=null, loopTimer=null;
function connectPlayer(){
  if(!musicStarted||ytPlayer||!window.YT||!YT.Player)return;
  ytPlayer=new YT.Player('player',{events:{onReady:function(e){if(!musicStarted)return;e.target.playVideo();loopTimer=setInterval(()=>{if(!musicStarted||!ytPlayer)return;try{if(ytPlayer.getPlayerState()===YT.PlayerState.PLAYING&&ytPlayer.getCurrentTime()>=clipEnd){ytPlayer.seekTo(clipStart,true);ytPlayer.playVideo();}}catch(_){}},180);},onStateChange:function(e){if(musicStarted&&e.data===YT.PlayerState.ENDED){e.target.seekTo(clipStart,true);e.target.playVideo();}}}});
}
window.onYouTubeIframeAPIReady=connectPlayer;
function startMusic(){if(musicStarted)return;musicStarted=true;$('music').hidden=false;const origin=location.protocol==='file:'?'':'&origin='+encodeURIComponent(location.origin);$('player').src=`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&start=${clipStart}&playsinline=1&controls=1&rel=0&enablejsapi=1${origin}`;if(window.YT&&YT.Player){connectPlayer()}else if(!document.getElementById('youtube-api')){const s=document.createElement('script');s.id='youtube-api';s.src='https://www.youtube.com/iframe_api';document.head.append(s);}}
$('minMusic').onclick=()=>{$('music').classList.toggle('min');$('minMusic').textContent=$('music').classList.contains('min')?'+':'−'};
$('closeMusic').onclick=()=>{musicStarted=false;clearInterval(loopTimer);loopTimer=null;if(ytPlayer){try{ytPlayer.stopVideo()}catch(_){}try{ytPlayer.destroy()}catch(_){}ytPlayer=null;}let frame=$('player');if(!frame){frame=document.createElement('iframe');frame.id='player';frame.title='Reproductor musical de YouTube';frame.allow='autoplay; encrypted-media; picture-in-picture';frame.referrerPolicy='strict-origin-when-cross-origin';$('music').insertBefore(frame,$('music').querySelector('p'));}else{frame.removeAttribute('src')}$('music').hidden=true;};

window.Henrik.startMusic=startMusic;
})();
