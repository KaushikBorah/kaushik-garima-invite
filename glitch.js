// letters only become letters, digits only digits, punctuation stays
// language change: every line scrambles through the other script, then decodes into the new one
(()=>{
  const css=document.createElement('style');
  css.textContent=`.gx{animation:split .26s steps(2) infinite}
.gx.odd{animation-duration:.34s;animation-direction:reverse}
@keyframes split{0%{translate:-1.5px 0;text-shadow:2px 0 #c49a45aa,-2px 0 #1f7a6b88}35%{translate:1.5px 0;text-shadow:-3px 0 #d4202c88,2px 0 #1f7a6b77}70%{translate:0 0;text-shadow:1px 0 #c49a4599}100%{translate:-1px 0;text-shadow:-1px 0 #1f7a6b77}}
.decoding .enc{opacity:.72}`;
  document.head.append(css);
  const AS=[...'কখগঘচজটডতদনপফবভমৰলৱশসহঅআইউএও'],EN=[...'ABCDEFGHKLMNPRSTUVXYZabdeghknprstu'],ASN=[...'০১২৩৪৫৬৭৮৯'],ENN=[...'0123456789'];
  const cut=s=>window.Intl&&Intl.Segmenter?[...new Intl.Segmenter('as',{granularity:'grapheme'}).segment(s)].map(x=>x.segment):s.match(/\P{M}(?:\u09cd\P{M}|\p{M})*/gu)||[];
  let stop=null;
  window.decode=en=>{
    if(stop)stop();
    const lang=en?'en':'as',pool=en?AS:EN,nums=en?ASN:ENN,pick=a=>a[Math.random()*a.length|0],enc=c=>/^\p{Nd}/u.test(c)?pick(nums):/^\p{L}/u.test(c)?pick(pool)+(en||Math.random()<.5?'':pick(pool)):c,jobs=[];
    let line=0;
    for(const el of document.querySelectorAll(`.words [data-l=${lang}],.links [data-l=${lang}]`)){
      const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())if(w.currentNode.data.trim())nodes.push(w.currentNode);
      for(const n of nodes){
        const text=n.data.trim(),g=cut(text),box=document.createElement('span'),a=document.createTextNode(text),b=document.createElement('span');
        box.style.cssText='display:inline-block;line-height:inherit';b.className='enc';
        b.style.fontFamily=getComputedStyle(el).fontFamily.split(',')[0]+',Noto,serif';b.style.lineHeight='0';
        n.replaceWith(box);box.append(a,b);box.className=line%3?'gx':'gx odd';
        const full=box.getBoundingClientRect().width;a.data='';b.textContent=g.map(enc).join('');
        b.style.fontSize=Math.max(.75,Math.min(1,full/(b.offsetWidth||1)))+'em';a.data=text;b.textContent='';
        box.style.width=full+'px';box.style.textAlign='left';box.style.whiteSpace='nowrap';
        jobs.push({n,box,a,b,g,at:line++*45});
      }
    }
    document.body.classList.add('decoding');
    const t0=performance.now();let id,last=0;
    stop=()=>{cancelAnimationFrame(id);for(const j of jobs)j.box.replaceWith(j.n);document.body.classList.remove('decoding');stop=null;};
    const step=now=>{
      const t=now-t0;let busy=false;
      if(now-last>42||!last){last=now;
        for(const j of jobs){
          const k=Math.max(0,Math.min(j.g.length,Math.floor((t-j.at-260)/620*j.g.length)));
          if(k<j.g.length)busy=true;
          j.a.data=j.g.slice(0,k).join('');j.b.textContent=j.g.slice(k).map(enc).join('');
        }
        if(!busy)return stop();
      }
      id=requestAnimationFrame(step);
    };
    step(t0);
  };
})();
