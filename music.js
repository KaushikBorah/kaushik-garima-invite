// music: a dhol roll while the bow unwinds, then the song as the card appears, with a button to mute it
(()=>{
  const a=document.getElementById('music'),roll=document.getElementById('roll'),b=document.getElementById('sound'),cover=document.getElementById('cover');
  let on=true,started=false,fade;
  const show=()=>{const p=on&&!a.paused&&!a.muted;b.setAttribute('aria-pressed',p);b.setAttribute('aria-label',p?'Mute music':'Play music');};
  const swell=()=>{clearInterval(fade);let v=0;a.volume=0;fade=setInterval(()=>{v=Math.min(.7,v+.035);a.volume=v;if(v>=.7)clearInterval(fade);},90);};
  const play=()=>{a.muted=false;swell();return a.play().then(show,show);};
  cover.addEventListener('click',()=>{
    if(started)return;started=true;
    // phones only allow sound that begins with a tap, so begin muted now and bring it up when the card shows
    a.muted=true;a.play().catch(()=>{});
    const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(!still){roll.volume=.85;roll.play().catch(()=>{});}
    setTimeout(()=>{if(on&&!document.hidden){a.currentTime=0;play();}},still?0:2500);
    setTimeout(()=>{b.hidden=false;},still?0:2900);
  });
  b.addEventListener('click',()=>{if(on&&!a.paused&&!a.muted){on=false;clearInterval(fade);a.pause();roll.pause();show();}else{on=true;play();}});
  document.addEventListener('visibilitychange',()=>{if(!started)return;if(document.hidden){a.pause();roll.pause();}else if(on&&!b.hidden)play();});
  a.addEventListener('play',show);a.addEventListener('pause',show);
})();
