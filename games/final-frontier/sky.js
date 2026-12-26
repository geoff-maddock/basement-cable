// The living sky behind every picture: gas clouds, stars, suns and the black star, drawn on the graphics card.
// Without one, or with "Moving pictures" off, it draws a single still picture instead.
window.SKY=(()=>{
 const V='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
 const F=`precision highp float;uniform vec2 R;uniform float T,W,K;uniform vec3 A,B,G;uniform vec4 S,N;uniform vec3 C;uniform float P;
 float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
 float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 float b(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=mat2(1.6,1.2,-1.2,1.6)*p+3.1;a*=.5;}return v;}
 vec3 st(vec2 u,float z){vec2 g=u*z,i=floor(g),f=fract(g)-.5;float k=h(i);if(k<.72)return vec3(0);vec2 o=(vec2(h(i+7.),h(i+13.))-.5)*.7;float d=length((f-o)*vec2(1.,1.)),r=.018+.05*pow(h(i+3.),6.);float t=.75+.25*sin(T*(.6+k*2.)+k*40.);
  return mix(vec3(.8,.95,1.),vec3(1.,.8,.62),step(.8,h(i+21.)))*(smoothstep(r,r*.25,d)+.35*smoothstep(r*5.,0.,d)*step(.5,h(i+3.)))*t;}
 // Bright near stars with a soft cross of light
 vec3 br(vec2 u){vec2 g=u*3.1,i=floor(g),f=fract(g)-.5;float k=h(i+41.);if(k<.8)return vec3(0);vec2 o=f-(vec2(h(i+5.),h(i+17.))-.5)*.6;float l=length(o),t=.8+.2*sin(T*(.5+k)+k*60.);float v=.0011/(l*l+.0006)*smoothstep(.36,.0,l)+.35*exp(-abs(o.x)*170.)*smoothstep(.2,0.,abs(o.y))+.35*exp(-abs(o.y)*170.)*smoothstep(.2,0.,abs(o.x));return mix(vec3(.6,.85,1.),vec3(1.,.82,.6),step(.55,h(i+9.)))*v*t*.55;}
 // A world: 1 ice, 2 sea and cloud, 3 giant with bands and a ring, 4 bare rock
 vec3 rim;
 vec4 world(vec2 u,vec3 lt){rim=vec3(0);vec2 d=(u-N.xy)/N.z;float l=length(d);vec4 o=vec4(0);if(l<1.5){float w=sqrt(max(0.,1.-l*l));vec3 nn=vec3(d,w);float k=N.w;
   if(l<1.){vec2 p=vec2(atan(d.x,w)+T*.006,asin(clamp(d.y,-1.,1.)));vec3 c;float g=b(p*2.6+b(p*4.)*.9);
     if(k<1.5){float cr=smoothstep(.06,.0,abs(b(p*5.)-.5));c=mix(vec3(.34,.5,.68),vec3(.93,.97,1.),smoothstep(.3,.62,g));c=mix(c,vec3(.2,.42,.62),cr*.55);}
     else if(k<2.5){float ld=smoothstep(.5,.56,b(p*2.2+7.));c=mix(vec3(.02,.13,.27),mix(vec3(.12,.28,.16),vec3(.5,.42,.26),g),ld);float cl=smoothstep(.48,.72,b(p*3.4+vec2(T*.004,0.)+b(p*2.+3.)*1.3));c=mix(c,vec3(.95),cl*.9);}
     else if(k<3.5){float y=p.y*7.+b(p*vec2(2.2,7.))*1.1;float q=b(vec2(y*1.3,p.x*.5));c=mix(vec3(.55,.24,.2),vec3(.98,.78,.54),smoothstep(.3,.7,q));c=mix(c,vec3(.36,.22,.42),smoothstep(.55,.8,b(vec2(y*2.1,9.)))*.6);}
     else{float q=b(p*7.);c=mix(vec3(.2,.19,.2),vec3(.6,.56,.52),smoothstep(.25,.75,g*.6+q*.4));}
     float li=max(0.,dot(nn,lt)),sh=smoothstep(-.06,.5,dot(nn,lt));vec3 at=k<1.5?vec3(.55,.8,1.):k<2.5?vec3(.35,.65,1.):k<3.5?vec3(1.,.66,.4):vec3(.3);c=c*(sh*1.15+.015)+at*pow(1.-w,2.6)*sh*.9;o=vec4(c,1.-smoothstep(1.-3./(N.z*C.z),1.,l));if(k<3.5)rim=at*smoothstep(-.35,.7,dot(normalize(d+.0001),lt.xy))*.75;}
   else if(k<3.5){vec3 at=k<1.5?vec3(.5,.78,1.):k<2.5?vec3(.3,.6,1.):vec3(1.,.6,.35);o=vec4(at*exp(-(l-1.)*22.)*smoothstep(-.35,.7,dot(normalize(d),lt.xy))*.75,0.);}}
  if(N.w>2.5&&N.w<3.5){vec2 z=vec2(d.x*.96+d.y*.28,(d.y*.96-d.x*.28)*4.6);float q=length(z);if(q>1.35&&q<2.35){float a=(.35+.65*n(vec2(q*34.,2.)))*smoothstep(1.35,1.45,q)*smoothstep(2.35,2.15,q)*(1.-.75*smoothstep(1.86,1.88,q)*smoothstep(1.95,1.93,q));bool fr=z.y<0.;if(l>1.||fr){float s2=l<1.?1.:mix(.12,1.,smoothstep(-.3,.6,dot(normalize(d),lt.xy)+.4));o=mix(o,vec4(vec3(.95,.78,.6)*s2,1.),a*.72);}}}
  return o;}
 void main(){vec2 u=(gl_FragCoord.xy-C.xy)/C.z;vec2 q=u;vec3 c=vec3(0);vec2 s=S.xy;float r=S.z;float ty=S.w;vec2 d=u-s;float L=length(d);
  if(ty>2.5){float m=r*r*1.6/(L*L+.0001);u=s+d*(1.-m);}
  if(W>.01){float a=atan(q.y-s.y*.6,q.x-s.x*.6),l=length(q-s*.6);vec2 g=vec2(a*22.,.35/(l+.05)+T*W*1.4);vec2 i=floor(g);float k=h(vec2(i.x,floor(g.y*.7)));float w=smoothstep(.93,1.,k)*smoothstep(.0,.35,l)*smoothstep(.5,.0,abs(fract(g.x)-.5));c+=w*mix(vec3(.45,.6,1.),vec3(1.),h(i))*1.3;}
  vec2 m=u*1.25+vec2(T*.0045,T*.0016)+K;float f=b(m+b(m*1.7+T*.004)*1.1),e=b(m*2.3-f*1.4+5.),du=b(m*3.1+f*2.);
  c+=mix(G,A,smoothstep(.25,.8,f))*(.35+f*.75);c+=B*pow(max(e*f*2.1-.28,0.),1.5)*2.1;c*=mix(.26,.95,smoothstep(.3,.62,du));c+=A*pow(max(f-.5,0.),2.)*3.;
  c+=(st(u+T*.0004,9.)+st(u+3.+T*.0008,17.)*.8+st(u+9.+T*.0012,33.)*.6+br(u+T*.0006))*(1.-W*.7);
  if(ty>.5&&ty<2.5){vec3 hot=ty<1.5?vec3(1.,.62,.3):vec3(1.,.94,.7),mid=ty<1.5?vec3(1.,.26,.07):vec3(1.,.66,.16),dk=ty<1.5?vec3(.42,.03,.01):vec3(.95,.36,.03);
   float a=atan(d.y,d.x);float fl=b(vec2(a*2.2+1.,L*5.-T*.12))*P;c+=mid*pow(r/max(L,r*.9),2.4)*(.62+fl*.9)*.9;
   if(L<r){vec2 z=d/r;float w=sqrt(1.-dot(z,z));vec2 k=z/(.55+w*.6)*1.7;float g=b(k*2.1+vec2(T*.03,0.)+b(k*3.-T*.02));vec3 su=mix(dk,mid,smoothstep(.25,.52,g));su=mix(su,hot,smoothstep(.5,.78,g));su*=.55+.7*w;su+=mid*pow(1.-w,3.)*1.3;c=mix(c,su,smoothstep(r,r*.985,L));}}
  if(ty>2.5){float a=atan(d.y,d.x);float g=b(vec2(a*1.6+T*.25,L*16.-T*.1));c+=vec3(1.,.55,.25)*exp(-pow((L-r*1.32)/(r*.16),2.))*(.55+g*1.2);c+=vec3(1.,.9,.7)*exp(-pow((L-r*1.08)/(r*.035),2.))*1.3;
   vec2 z=vec2(d.x,(d.y+d.x*.18)*5.2);float l=length(z);float di=smoothstep(r*1.35,r*1.6,l)*smoothstep(r*3.3,r*1.7,l);float an=atan(z.y,z.x);float w=b(vec2(l*14./r*.12+T*.02,an*3.+T*.35-l*3./r));vec3 dc=mix(vec3(1.,.36,.12),vec3(1.,.86,.6),w)*di*(1.05+.6*cos(an+.4))*(.4+w);
   float dark=smoothstep(r*1.03,r*.99,L);c*=1.-dark;c+=dc*(1.-dark*step(0.,d.y+d.x*.18));}
  if(N.w>.5){vec3 lt=normalize(ty>.5&&ty<2.5?vec3(s-N.xy,.25):vec3(-.62,.42,.5));vec4 w=world(u,lt);c=w.a>0.?mix(c+rim,w.rgb,w.a):c+w.rgb;}
  vec2 e2=gl_FragCoord.xy/R-.5;c*=1.-.5*dot(e2,e2);c=c/(1.+c*.28);gl_FragColor=vec4(pow(max(c,0.),vec3(.86)),1.);}`;
 const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
 const PAL={teal:['#0c4a4c','#ff7a4d','#04191d'],rose:['#4a2350','#ff9a5a','#14081c'],blue:['#17326e','#8f7bff','#050c20'],dark:['#1c2030','#c8502e','#05070c'],gold:['#8a3c1e','#ffc860','#3a1410'],ice:['#2c3a6e','#e08aa0','#0c1230']};
 let cv,gl,U={},st={p:'teal',s:[0,0,0,0],n:[0,0,0,0],w:0,f:1},box=null,goal=null,t0=performance.now(),last=0,busy=0,slow=0,q=.55,still=false,on=true;
 const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
 const flat=()=>{const x=cv.getContext('2d'),w=cv.width=cv.clientWidth||800,h=cv.height=cv.clientHeight||400,P=PAL[st.p],g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,P[2]);g.addColorStop(1,P[0]);x.fillStyle=g;x.fillRect(0,0,w,h);let r=7;const R=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<160;i++){x.fillStyle='rgba(235,250,255,'+(.3+R()*.6)+')';x.beginPath();x.arc(R()*w,R()*h,.5+R()*1.4,0,7);x.fill()}
  const[a,b,c,k]=st.s;if(k){const [X0,Y0,H]=box||[w/2,h/2,h],X=X0+a*H,Y=Y0-b*H,q=c*H,z=x.createRadialGradient(X,Y,q*.2,X,Y,q*2.6),C=k===1?'255,90,40':'255,200,90';z.addColorStop(0,`rgba(${C},.9)`);z.addColorStop(1,`rgba(${C},0)`);x.fillStyle=z;x.fillRect(0,0,w,h);x.fillStyle=k===3?'#000':k===1?'#ff7a3c':'#ffe9a8';x.beginPath();x.arc(X,Y,q,0,7);x.fill()}};
 const draw=t=>{if(!cv)return;if(!gl)return flat();const w=Math.max(2,cv.clientWidth*q|0),h=Math.max(2,cv.clientHeight*q|0);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}gl.viewport(0,0,w,h);const P=PAL[st.p].map(hex);gl.uniform2f(U.R,w,h);gl.uniform1f(U.T,still?20:(t-t0)/1000);gl.uniform1f(U.W,st.w);gl.uniform1f(U.K,st.p.length*3.7);gl.uniform1f(U.P,st.f);gl.uniform3fv(U.A,P[0]);gl.uniform3fv(U.B,P[1]);gl.uniform3fv(U.G,P[2]);gl.uniform4fv(U.S,st.s);gl.uniform4fv(U.N,st.n);{const[x,y,k]=box||[cv.clientWidth/2,cv.clientHeight/2,cv.clientHeight],z=w/cv.clientWidth;gl.uniform3f(U.C,x*z,h-y*z,k*z)}gl.drawArrays(gl.TRIANGLES,0,3)};
 // About thirty pictures a second; on a slow computer it draws fewer dots, and then fewer pictures.
 const loop=t=>{requestAnimationFrame(loop);if(!still&&goal&&t-last>=32)box=box.map((v,i)=>v+(goal[i]-v)*.13);if(still||!on||document.hidden||t-last<(slow>2?95:32))return;const a=performance.now();if(last&&t-last>90&&++busy>12){busy=0;if(slow<4){if(++slow>2)document.documentElement.dataset.lite='';q=Math.max(.28,q*.75)}}last=t;draw(t)};
 return{mount(c){cv=c;try{gl=c.getContext('webgl',{antialias:false,alpha:false,preserveDrawingBuffer:true});const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,V));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,F));gl.linkProgram(p);gl.useProgram(p);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'p');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);for(const k of'RTWKABGSPNC')U[k]=gl.getUniformLocation(p,k)}catch(e){gl=null;const n=c.cloneNode();c.replaceWith(n);cv=n}
   new ResizeObserver(()=>draw(performance.now())).observe(cv);requestAnimationFrame(loop)},
  frame(x,y,k,now){goal=[x,y,k];if(now||still||!box)box=[...goal];if(still)draw(performance.now())},set(o){st={p:'teal',s:[0,0,0,0],n:[0,0,0,0],w:0,f:1,...o};draw(performance.now())},at:()=>box||[cv.clientWidth/2,cv.clientHeight/2,cv.clientHeight],star(v){const c=st.s.join()!==v.join();st.s=v;if(still&&c)draw(performance.now())},still(v){still=v;draw(performance.now())},show(v){on=v}}})();
