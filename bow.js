// satin bow on the opening cover: 3D-rendered ribbon pieces and their animation
(()=>{const old=document.querySelector('.bow>svg');if(!old)return;
const bowEl=old.parentNode,ribbon=ribbonBow(bowEl,matchMedia('(prefers-reduced-motion:reduce)').matches);
document.querySelectorAll('.bow>.band').forEach(e=>e.remove());
if(ribbon){old.remove();document.body.classList.add('gl');}else old.outerHTML="<span class=\"piece l\"><span class=\"band l\"></span><svg viewBox=\"-220 -110 440 310\" aria-hidden=\"true\"><defs><clipPath id=\"kl\"><rect x=\"-40\" y=\"-40\" width=\"40.4\" height=\"80\"/></clipPath></defs><g><g><g class=\"tail\"><g class=\"sway\"><image href=\"taill.webp\" x=\"-200\" y=\"0\" width=\"200\" height=\"200\"/></g></g><g class=\"loop\"><g class=\"grow\"><g class=\"flex\"><image href=\"loopl.webp\" x=\"-215\" y=\"-155\" width=\"215\" height=\"235\"/></g></g><g clip-path=\"url(#kl)\"><image href=\"knot.webp\" x=\"-40\" y=\"-40\" width=\"80\" height=\"80\"/></g></g></g></svg></span><span class=\"piece r\"><span class=\"band r\"></span><svg viewBox=\"-220 -110 440 310\" aria-hidden=\"true\"><defs><clipPath id=\"kr\"><rect x=\"-40\" y=\"-40\" width=\"40.4\" height=\"80\"/></clipPath></defs><g><g transform=\"scale(-1 1)\"><g class=\"tail\"><g class=\"sway\"><image href=\"tailr.webp\" x=\"-200\" y=\"0\" width=\"200\" height=\"200\"/></g></g><g class=\"loop\"><g class=\"grow\"><g class=\"flex\"><image href=\"loopr.webp\" x=\"-215\" y=\"-155\" width=\"215\" height=\"235\"/></g></g><g clip-path=\"url(#kr)\"><image transform=\"scale(-1 1)\" href=\"knot.webp\" x=\"-40\" y=\"-40\" width=\"80\" height=\"80\"/></g></g></g></svg></span>";
const s=document.createElement('style');s.textContent="\n/* satin bow: shading, cast shadows, tying-in, breathing loops, swaying tails and a passing sheen */\n.bow{margin-bottom:78px}\n.bow>svg{left:-60%;top:-5%;width:220%;height:155%;filter:drop-shadow(0 3px 2px #0009) drop-shadow(0 16px 14px #000c)}\n.bow::after{content:\"\";position:absolute;z-index:1;inset:2% -6% -8%;border-radius:50%;background:radial-gradient(closest-side,#000c 70%,transparent);pointer-events:none}\n.band{top:calc(50% - 22px);height:44px;overflow:hidden;background:url(band.webp) center/160px 44px repeat-x;filter:drop-shadow(0 3px 2px #0009) drop-shadow(0 14px 12px #000b);animation:bandin 1s cubic-bezier(.2,.8,.2,1) both}\n.band.l{--from:-62vw}.band.r{--from:62vw}\n@keyframes bandin{from{translate:var(--from) 0}}\n.grow,.flex{transform-origin:-60px 0}\n.grow{animation:tie 1.3s cubic-bezier(.3,1.5,.4,1) .5s both}\n@keyframes tie{from{transform:scale(.08) rotate(24deg);opacity:0}}\n.flex{animation:flex 2.6s ease-in-out 1.8s infinite}\n@keyframes flex{50%{transform:scale(1.03,.95) rotate(-3deg)}}\n.sway{transform-origin:-55px 30px;animation:drop 1.1s cubic-bezier(.3,1.4,.4,1) .8s both,sway 3.1s ease-in-out 1.9s infinite}\n@keyframes drop{from{transform:translate(40px,-50px) scale(.3);opacity:0}}\n@keyframes sway{35%{transform:rotate(5deg)}70%{transform:rotate(-3deg)}}\n.loop,.tail{transition:transform .8s cubic-bezier(.5,-.4,.6,1),opacity .5s ease .25s}\n.open .loop{transform:scale(.1) rotate(-35deg)}\n.open .tail{transform:translate(-30px,110px) rotate(22deg)}\n.open .bow::after{opacity:0;transition:opacity .6s .6s}\n\n/* on tap: the jaapi rolls off to the left first, then the bow comes undone and the cover opens */\n.bow>img{transition:translate 1.15s cubic-bezier(.55,0,.75,.55),transform 1.15s cubic-bezier(.55,0,.75,.55)}\n.open .bow>img{translate:calc(-50vw - 75%) 0;transform:rotate(var(--roll,-360deg))}\n.bow .t{transition:opacity .3s}\n.open .bow .t{opacity:0}\n.bow::after{transition:opacity .4s .1s}\n.open .bow::after{opacity:0;transition:opacity .4s .1s}\n.open .loop,.open .tail{transform:none;opacity:1;transition:none}\n/* each side is one solid piece: band, loop, tail and half the knot move together */\n.piece{position:absolute;inset:0;z-index:1;transition:transform 1.2s cubic-bezier(.6,0,.45,1) 1.1s}\n.piece>svg{position:absolute;left:-60%;top:-5%;width:220%;height:155%;overflow:visible;filter:drop-shadow(0 3px 2px #0009) drop-shadow(0 16px 14px #000c)}\n.piece.l{clip-path:inset(-400px 50% -400px -3000px)}\n.piece.r{clip-path:inset(-400px -3000px -400px calc(50% - .5px))}\n.open .band.l,.open .band.r{transform:none;transition:none}\n.open .piece.l{transform:translateX(calc(var(--d,460)*-1px))}\n.open .piece.r{transform:translateX(calc(var(--d,460)*1px))}\n.open .face{transition:opacity .3s 2.3s}\n.open .door{transition-delay:1.75s}\n.open #cover{transition:visibility 0s 3.5s}\n.open .words>*{transition-delay:calc(var(--i)*.22s + 1.8s)}\n/* no entrance animation */\n.band,.grow{animation:none}\n.sway{animation:sway 3.1s ease-in-out infinite}\n/* live ribbon: time the cover to open once the bow has unwound */\n.gl.open .face{transition:opacity .3s 2.8s}\n.gl.open .door{transition-delay:2.3s}\n.gl.open #cover{transition:visibility 0s 4.1s}\n.gl.open .words>*{transition-delay:calc(var(--i)*.22s + 2.7s)}\n";document.head.append(s);
const cover=document.getElementById('cover');if(cover)cover.addEventListener('click',()=>{if(ribbon)ribbon.pull();const j=document.querySelector('.bow>img'),w=j.offsetWidth;
j.style.setProperty('--roll',-(innerWidth/2+w*.75)/(w/2)*57.3+'deg');
const d=innerWidth/2+w*1.2,box=document.querySelector('.bow');box.style.setProperty('--d',d);},true);})();
// live 3D ribbon bow (WebGL2). Each side is one continuous strip: tail -> loop -> band.
// Pulling it by p shrinks the loop through the knot, draws the tail in after it, then slides the band away.
function ribbonBow(bow,still){
  const cv=document.createElement('canvas'),gl=cv.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
  if(!gl)return null;
  const VS=`#version 300 es
in vec3 P;in vec3 U;in vec3 W;in vec3 M;uniform vec4 V;out vec3 u,w;out vec3 m;
void main(){u=U;w=W;m=M;gl_Position=vec4(P.x*V.x,1.-(P.y+160.)*V.y,-P.z/420.,1.);}`;
  const FS=`#version 300 es
precision highp float;in vec3 u,w;in vec3 m;out vec4 o;
float st(float e,float x){float f=fwidth(x)*.7+1e-5;return smoothstep(e-f,e+f,x);}
float bnd(float a,float b,float x){return st(a,x)*(1.-st(b,x));}
void main(){
  float t=m.y,a=abs(t),s=m.x;
  vec3 Tu=normalize(u),Tv=normalize(w),n=normalize(cross(Tu,Tv));if(n.z<0.)n=-n;
  vec3 red=vec3(.46,.008,.016),gold=vec3(.80,.50,.13),cream=vec3(.82,.74,.6);
  float far=1.-smoothstep(1.2,3.,fwidth(s));
  vec3 c=red;float sp=1.;
  float g=bnd(.86,.965,a);c=mix(c,gold*(.85+.15*sin(s*2.6)*far),g);sp=mix(sp,1.7,g);
  float d=bnd(.735,.775,a)*mix(.55,bnd(0.,3.4,mod(s,6.)),far);c=mix(c,cream,d);
  float q=abs(mod(s,32.)-16.)/11.+a/.5,on=step(32.,s),k=on*bnd(.76,1.,q),e=on*(1.-st(.34,q));
  c=mix(c,cream,k);c=mix(c,gold,e);sp=mix(sp,.4,max(k,d));sp=mix(sp,1.5,e);
  c*=1.+.05*sin(s*5.2)*sin(t*95.)*far;
  vec3 L=normalize(vec3(-.36,-.42,.83)),H=normalize(vec3(-.25,-.55,.8)),K=normalize(vec3(.55,-.1,.83));
  float df=clamp(dot(n,L),0.,1.),rim=pow(1.-clamp(n.z,0.,1.),2.5),ao=m.z;
  float a1=dot(Tu,H),b1=dot(Tv,H),a2=dot(Tu,K),b2=dot(Tv,K);
  float S=sp*ao*(.5*exp(-(a1*a1*22.+b1*b1*3.2))+.26*exp(-(a2*a2*36.+b2*b2*2.5)));
  float lit=(.17+.95*df)*ao;
  vec3 r=vec3(c.r*lit+S*.95+rim*.05,c.g*lit+S*(.15+c.g*.8),c.b*lit+S*(.13+c.b*.6));
  if(s<26.*(1.-a)+.8)discard;r=r/(1.+r*.18)*1.18;o=vec4(pow(clamp(r,0.,1.),vec3(1./2.2)),1.);
}`;
  const pr=gl.createProgram();
  for(const [ty,src] of [[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,FS]]){const s=gl.createShader(ty);gl.shaderSource(s,src);gl.compileShader(s);gl.attachShader(pr,s);}
  gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS)){console.warn(gl.getProgramInfoLog(pr));return null;}
  gl.useProgram(pr);gl.enable(gl.DEPTH_TEST);gl.clearColor(0,0,0,0);
  const {sin,cos,PI,pow,abs,sqrt,min,max}=Math, cl=x=>x<0?0:x>1?1:x, ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x);};
  const A=17,G=[70,130,150],KN=30,NV=((G[0]+G[1]+G[2]+3)*2+KN+1)*A,F=12,D=new Float32Array(NV*F);
  const ix=[];let base=0;
  for(const n of [...G,...G,KN]){for(let i=0;i<n;i++)for(let j=0;j<A-1;j++){const v=base+i*A+j;ix.push(v,v+1,v+A,v+1,v+A+1,v+A);}base+=(n+1)*A;}
  const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,D.byteLength,gl.DYNAMIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix),gl.STATIC_DRAW);
  ['P','U','W','M'].forEach((n,i)=>{const l=gl.getAttribLocation(pr,n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,3,gl.FLOAT,false,F*4,i*12);});
  const uV=gl.getUniformLocation(pr,'V');
  let half=220,r=1,time=0,q=0,mir=1;
  const loopP=(u,t)=>{
    const th=2*PI*u,k=(1-cos(th))/2,big=ss(0,.35,r);
    let z=77*r*(1+.045*sin(time*2.4+mir))*sin(th)*pow(k,.55)*1.12;const hw=12+21*ss(0,.75,k)*big;
    z+=pow(1-k,1.3)*5*cos(t*PI*2.6+.6)*big+1.8*sin(t*3.1+th*2)*k;
    const Y=t*hw+3*sin(th+.5)*k,up=Y*.7248-z*.6889,dz=z*.7248+Y*.6889,a=-.40+.03*sin(time*2.4),X=-172*r*k;
    return [-26+X*cos(a)-up*sin(a),-up*cos(a)-X*sin(a),dz];};
  const tc=u=>[-34-128*u-14*sin(u*PI*1.7),22+146*u-15*sin(u*PI*1.5)];
  const tailP=(u,t)=>{
    const [x,y]=tc(u),[x2,y2]=tc(u+.004);let dx=x2-x,dy=y2-y;const l=sqrt(dx*dx+dy*dy);dx/=l;dy/=l;
    const hw=12+13*ss(0,.45,u),ph=.95*sin(u*7.2-.9+.35*sin(time*1.9+mir))+.15;
    const z=15*sin(u*8.4+.4)+(1-u)*(1-u)*5*cos(t*8);
    const px=x-dy*t*hw*cos(ph)+34,py=y+dx*t*hw*cos(ph)-22,b=(.075*sin(time*2+mir*.8)+.03*sin(time*3.3))*u;
    return [px*cos(b)-py*sin(b)-34,px*sin(b)+py*cos(b)+22,-100+z+t*hw*sin(ph)];};
  // folds belong to the cloth (bo = cloth position at the knot), so they travel with it; a soft wave runs out to the far end
  let bo=0;
  const bandP=(u,t)=>{const x=u*(half+8),v=2*PI*(x+bo)/160,g=ss(20,150,x);
    return [-x,t*20+.8*sin(v+1)+2.6*g*sin(x*.021-time*2),-170+4*sin(v+t*1.1)+2*sin(2*v+.7-t)+3.5*g*sin(x*.03-time*2+t*.6)-2.5*t*t];};
  const knotP=(u,t)=>{const a=(u-.5)*PI*.98,c=cos(a),hw=(27+7*abs(sin(a)))*(1-ss(.35,1,q));
    return [t*hw+2*sin(a*2)*(1-q),(33-14*q)*sin(a),110+(24*c-9*t*t+2.2*cos(t*9+a*1.3)*(.4+.6*abs(sin(a)))+2*sin(t*4+1))*(1-q*.6)];};
  const mid=(A-1)/2;let o=0;
  function grid(n,fn,m,ao,sx){
    const s=o;let arc=0;
    for(let i=0;i<=n;i++)for(let j=0;j<A;j++){const p=fn(i/n,j/mid-1),b=(s+i*A+j)*F;D[b]=p[0]*sx;D[b+1]=p[1];D[b+2]=p[2];}
    for(let i=0;i<=n;i++){
      const c=(s+i*A+mid)*F;if(i){const d=c-A*F;arc+=sqrt((D[c]-D[d])**2+(D[c+1]-D[d+1])**2+(D[c+2]-D[d+2])**2);}
      for(let j=0;j<A;j++){const b=(s+i*A+j)*F,u0=(s+max(0,i-1)*A+j)*F,u1=(s+min(n,i+1)*A+j)*F,w0=(s+i*A+max(0,j-1))*F,w1=(s+i*A+min(A-1,j+1))*F;
        for(let k=0;k<3;k++){D[b+3+k]=D[u1+k]-D[u0+k];D[b+6+k]=D[w1+k]-D[w0+k];}
        D[b+9]=arc;D[b+10]=j/mid-1;D[b+11]=ao(i/n);}
    }
    for(let i=0;i<=n;i++)for(let j=0;j<A;j++){const b=(s+i*A+j)*F;D[b+9]=m(D[b+9],arc);}
    o+=(n+1)*A;return arc;
  }
  // rest lengths of the loop and tail
  const C0=grid(G[1],loopP,x=>x,()=>1,1);o=0;const LT=grid(G[0],tailP,x=>x,()=>1,1);o=0;
  function draw(p,t){
    // fixed length: whatever leaves the loop and tail enters the band, and both ends move from the first moment
    const T=C0+LT;time=t;r=cl(1-p/(T*.9));q=cl((p-T*.86)/(T*.14));const vis=min(LT,T-p-C0*r),seen=ss(0,.12,r),f=cl(r*10);
    o=0;
    for(const s of [1,-1]){mir=s;
      grid(G[0],tailP,a=>vis-a,u=>.35+.65*ss(.1,.5,u),s);
      const arc=grid(G[1],loopP,a=>r>.012?vis+a*f:-99,u=>{const k=(1-cos(2*PI*u))/2,b=.30+.70*ss(.12,.75,k);return u>.5?b*(.62+.38*ss(.5,1,k)):b;},s);
      bo=vis+arc*f;grid(G[2],bandP,a=>bo+a,u=>{const x=u*(half+8),e=40+150*r;return 1-.5*seen*(1-ss(e-14,e+16,x))-.35*(1-q)*(1-ss(30,60,x));},s);
    }
    grid(KN,knotP,a=>a+q*0+1000-5,u=>q>=1?0:.35+.65*ss(1,.6,abs(u-.5)*2),1);
    gl.viewport(0,0,cv.width,cv.height);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(uV,1/half,2/380,0,0);gl.bufferSubData(gl.ARRAY_BUFFER,0,D);
    gl.drawElements(gl.TRIANGLES,q>=1?ix.length-KN*(A-1)*6:ix.length,gl.UNSIGNED_SHORT,0);
  }
  function fit(){const w=bow.offsetWidth,u=w/200,W=innerWidth,d=min(devicePixelRatio||1,2);half=W/2/u;
    cv.style.cssText='position:absolute;z-index:1;pointer-events:none;filter:drop-shadow(0 8px 9px #000b);width:'+W+'px;height:'+380*u+'px;left:'+(w-W)/2+'px;top:'+(w/2-160*u)+'px';
    cv.width=W*d;cv.height=380*u*d;}
  fit();bow.prepend(cv);
  const all=()=>C0+LT+half+40;
  let start=performance.now(),pull=0,done=false;
  // already tied on arrival; sways gently, and unwinds on tap
  function frame(now){
    if(done)return;
    const t=(now-start)/1000;let p=0;
    if(pull){const x=(now-pull)/1000-.85;if(x>0)p=all()*pow(min(1,x/1.95),1.7);if(x>1.95){done=true;}}
    draw(p,t);requestAnimationFrame(frame);
  }
  if(still)draw(0,0);else requestAnimationFrame(frame);
  addEventListener('resize',()=>{if(!done){fit();if(still)draw(0,0);}});
  cv.paint=(p,t)=>{done=true;draw(p,t);};cv.info=()=>[C0,LT,all()];
  return {pull(){pull=performance.now();}};
}
