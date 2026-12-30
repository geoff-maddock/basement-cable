/* Running and jumping. Shift runs, Space jumps, WASD or the arrows walk Jack directly. Low things can be jumped over; he always lands somewhere he can walk away from. */
const GO=['dale','dale_cap','dale_fez','dale_shirt','dale_shirtfez','dale_tux'].map(n=>n+'_go');
const KNEEL=['stosh','ed','badg1','badg2','badg3'].map(n=>n+'_go');
Object.assign(FPS,{run:15,jump:9,kick:9});
/** Is Jack in a hurry? Shift swaps whatever the Run button says. */
const running=()=>!!(KEY.ShiftLeft||KEY.ShiftRight)!==!!SET.run;
/** Which way the keys point, as a step on the floor grid */
const wish=()=>{let sx=(right()?1:0)-(left()?1:0),sy=(downK()?1:0)-(upK()?1:0);if(!sx&&!sy)return[0,0];const x=sx/2+sy,y=sy-sx/2,l=Math.hypot(x,y);return[x/l,y/l]};
/* Furniture low enough to clear, room by room: anything solid inside these areas */
const LOW={hall:[[3.4,3.5,11.8,9.3]],temple:[[1.2,5,3.1,9.8],[12,5,13.9,9.8]],street:[[0,5.8,32,6.5]],diner:[[1.3,1.3,2.9,6.7],[7.5,6.1,10.1,7.1]],store:[[2.7,4.7,5.7,5.7],[7.8,4.8,8.6,5.6]]};
Object.assign(World.prototype,{
  lowAt(x,y){const L=LOW[this.name];if(!L)return false;x=(Math.floor(x*4)+.5)/4;y=(Math.floor(y*4)+.5)/4;let hit=false;for(const s of this.r.solid)if(x>s[0]-.22&&x<s[2]+.22&&y>s[1]-.22&&y<s[3]+.22){if(!L.some(b=>s[0]>=b[0]&&s[1]>=b[1]&&s[2]<=b[2]&&s[3]<=b[3]))return false;hit=true}return hit},
  /** Every patch of floor that can be walked to from here */
  reach(x,y){const s=this.nearest(x,y),W=this.W,H=this.H,o=new Uint8Array(W*H);if(!s)return o;const q=[s[1]*W+s[0]];o[q[0]]=1;while(q.length){const n=q.pop(),i=n%W;for(const m of[i?n-1:-1,i<W-1?n+1:-1,n-W,n+W])if(m>=0&&m<W*H&&!o[m]&&this.free[m]){o[m]=1;q.push(m)}}return o},
  /** Where a jump that way comes down. want: the usual distance, max: the furthest he can stretch it to clear something */
  landing(d,vx,vy,want,max){const z=this.reach(d.gx,d.gy);let far=0;for(let r=.1;r<=max+.3;r+=.1){const x=d.gx+vx*r,y=d.gy+vy*r;if(!this.isFree(x,y)&&!this.lowAt(x,y))break;far=r}
    const ok=r=>{const x=d.gx+vx*r,y=d.gy+vy*r;return r<=far+.001&&this.isFree(x,y)&&z[Math.floor(y*4)*this.W+Math.floor(x*4)]};
    const over=r=>{for(let k=.1;k<r;k+=.1)if(!this.isFree(d.gx+vx*k,d.gy+vy*k))return true;return false};
    let r=0;if(!want){for(let k=.4;k<=max;k+=.1)if(ok(k)&&over(k)){r=k;break}}
    else{for(let k=want;k<=max;k+=.1)if(ok(k)){r=k;break}if(!r)for(let k=want;k>.2;k-=.1)if(ok(k)){r=k;break}}
    if(r&&over(r))for(const k of[.3,.2,.1])if(ok(r+k)&&r+k<=max+.3){r+=k;break}
    return{r,x:d.gx+vx*r,y:d.gy+vy*r,over:r>0&&over(r)}},
  leap(d,vx,vy,want,max,then){const l=this.landing(d,vx,vy,want,max);if(vx||vy)d.face(d.gx+vx,d.gy+vy);d.air={x0:d.gx,y0:d.gy,x1:l.x,y1:l.y,t:0,d:.40+.10*l.r,h:Math.max(l.over?.98:.5,.42+.17*l.r),over:l.over,then};SND.whoosh();return l},
  canRoam(){const d=this.actors.dale;return S&&d&&this.r&&!UI.busy&&!UI.open&&!S.fight&&!this.mode&&$('#title').hidden?d:null},
  /** Space, while exploring */
  jump(){const d=this.canRoam();if(!d||d.air)return;let[vx,vy]=wish(),go=vx||vy;if(!go&&d.path.length){const a=Math.atan2(d.path[0][1]-d.gy,d.path[0][0]-d.gx);vx=Math.cos(a);vy=Math.sin(a);go=1}if(!go){const a=d.dir*Math.PI/4;vx=Math.cos(a);vy=Math.sin(a)}
    const fast=go&&(running()||d.dash),l=this.leap(d,vx,vy,go?fast?2.5:1.4:0,go?fast?3.2:2.2:2.2,()=>{SND.step(this.name==='street');SND.thud();if(this.name==='street')burst(this,d.sx,d.sy,9,[0xdfe8fb,0xffffff],{r:20,fall:2});if(d.path.length){const e=d.path[d.path.length-1],p=this.route(d.gx,d.gy,e[0],e[1]);d.path=p||[];if(!d.path.length&&d.arrive)d.arrive()}});
    romp(l.over?'over':'jump')},
  /** The nearest person or thing Jack could use from here */
  near(){const d=this.canRoam();if(!d)return null;let b=null,bd=2.1;const see=(h,x,y,k)=>{const a=Math.atan2(y-d.gy,x-d.gx)-d.dir*Math.PI/4,q=Math.hypot(x-d.gx,y-d.gy),e=q+(q>.5?(1-Math.cos(a))*.45:0)+k;if(q<2.1&&e<bd){bd=e;b=h}};
    for(const k in this.actors){const a=this.actors[k];if(k!=='dale'&&a.vis&&!a.mute&&actorDef(k)){const st=actorDef(k).stand;see({who:k},a.gx,a.gy,k.startsWith('crowd')?.5:0);if(st)see({who:k},st[0],st[1],0)}}for(const k in this.r.spots){const f=spotDef(k),st=f&&(f.stand||this.r.spots[k].stand);if(st)see({spot:k},st[0],st[1],.1)}return b},
  /** E: use it */
  useNear(){const h=this.near();if(!h||this.actors.dale.air)return;this.click({x:0,y:0},h)},
  /** Walking with the keys */
  roam(dt){const d=this.canRoam();if(!d){const j=this.actors.dale;if(j&&j.keyed){j.keyed=0;if(!S||!S.fight)if(j.anim==='walk'||j.anim==='run')j.play('idle')}return}
    if(!d.air){const[vx,vy]=wish(),v=(running()?4.7:2.7)*dt;if(vx||vy){if(d.path.length){this.want=null;d.stop()}d.keyed=1;this.byKeys=1;const x=d.gx+vx*v,y=d.gy+vy*v;if(this.isFree(x,d.gy))d.gx=x;if(this.isFree(d.gx,y))d.gy=y;if(!this.isFree(d.gx,d.gy)){const n=this.nearest(d.gx,d.gy);if(n){d.gx+=((n[0]+.5)/4-d.gx)*.3;d.gy+=((n[1]+.5)/4-d.gy)*.3}}d.face(d.gx+vx,d.gy+vy);d.play(running()?'run':'walk')}else if(d.keyed){d.keyed=0;d.play('idle')}}
    if(this.byKeys){this.nt=(this.nt||0)-dt;if(this.nt<=0){this.nt=.12;const h=this.near();if(h){const a=h.who&&this.actors[h.who],st=a?null:(spotDef(h.spot).stand||this.r.spots[h.spot].stand),q=a?[a.sx,a.sy-30]:(p=>[p.x,p.y-34])(this.px(st[0],st[1])),s=this.onScreen(q[0],q[1]);this.tip(h,{x:parseFloat(s[0])/G.z,y:parseFloat(s[1])/G.z});$('#tip').textContent='E: '+(h.who?actorDef(h.who):spotDef(h.spot)).label}else this.tip(null)}}
    this.ran=d.anim==='run'?(this.ran||0)+dt:0;if(this.ran>1.3){this.ran=-6;romp('run')}}});
/* ---- What people have to say about it. 'crowd' is whoever is nearest; anyone not in the room is passed over. */
const ROMP={
  hall:{run:[['stosh','No running! I just waxed that!'],['marge','He runs like my second husband. Toward nothing.'],['dolores','Coats don\'t leave any faster, hon.'],['crowd','Is it a fire?'],['ed','Walk.']],
    jump:[['crowd','What\'s he jumping at?'],['teddy','Do another one!'],['stosh','There\'s people eating!'],['dale','Still got it.'],['ed','Floor\'s down there.']],
    over:[['crowd','MIND THE FISH!'],['crowd','He went right over my slaw!'],['stosh','That is a TABLE!'],['teddy','He cleared Harold!'],['crowd','Do that again, I had my eyes shut.'],['dale','Excuse me. Pardon me. Lovely cod.'],['marge','I\'ll give it a six.']]},
  street:{run:[['june','Where\'s the fire, hat man?'],['dale','It\'s warmer if you run. It is not warmer if you run.'],['june','You know the street\'s got two ends and they\'re both here.']],
    jump:[['dale','Hup!'],['june','What was that for?'],['dale','Keeping loose.'],['june','Very loose.']],
    over:[['dale','And he sticks the landing!'],['june','There\'s a gap right there. You could\'ve walked.'],['dale','Snowbank, one. Jack, also one.'],['june','All right. That one was pretty good.']]},
  diner:{run:[['dot','Sugar, there\'s nine feet of floor in here.'],['gus','I used to run. Look where it got me.']],jump:[['dot','You\'ll rattle the pies.'],['dale','Nice springy linoleum.']],over:[['dot','Off my counter! People eat there!'],['gus','Say, now that\'s how you leave a diner.'],['dot','I\'m adding that to the bill.']]},
  store:{run:[['teddy','You\'re doing LAPS!']],jump:[['teddy','That was so high!'],['dale','You should see me with a run-up.']],over:[['teddy','Over the DISPLAY!'],['teddy','I\'m not even going to tell my uncle.']]},
  temple:{run:[['dale','Nobody sees this place at a jog.']],jump:[['dale','The goat\'s judging me.']],over:[['dale','Two rows of pews. Somebody write that down.'],['dale','I\'ve always wanted to do that in church.']]},
  freezer:{run:[['dale','Running in a freezer. That\'s a new one.']],jump:[['dale','Cold! Cold floor!']]}};
let rompAt=0;const rompN={};
function romp(k){const L=ROMP[G.world.name]&&ROMP[G.world.name][k],now=performance.now();if(!L||now-rompAt<(k==='over'?2600:6500))return;const key=G.world.name+k;
  for(let i=0;i<L.length;i++){const n=(rompN[key]=(rompN[key]??-1)+1),[who,t]=L[n%L.length],d=A('dale');let a=A(who);if(who==='crowd')a=Object.values(G.world.actors).filter(x=>x.name.startsWith('crowd')).sort((p,q)=>Math.hypot(p.gx-d.gx,p.gy-d.gy)-Math.hypot(q.gx-d.gx,q.gy-d.gy))[0];if(!a||!a.vis)continue;UI.bark(a,t,2300);rompAt=now;return}}
