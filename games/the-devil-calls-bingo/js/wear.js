/* What Jack and June have on. Each look is its own set of drawings: people/<name><look> and faces/<name><look>. */
const LOOKS=['dale_cap','dale_fez','dale_shirt','dale_shirtfez','june_hat','june_coat','june_vcoat','dale_tux','june_gown'];
/** The drawings a person should be shown with right now */
function looks(name){
  if(!S)return name;
  if(name==='dale'&&F('tux'))return 'dale_tux';if(name==='june'&&F('gown'))return 'june_gown';
  if(name==='dale'){const top=F('jacket')?'shirt':'',hat=S.wear==='fez'?'fez':!F('ticket')&&!F('raid')&&!top?'cap':'';const l=top+hat;return l?'dale_'+l:'dale'}
  if(name==='june'&&(F('coffee')||F('jacket')))return F('coffee')?F('jacket')?'june_coat':'june_hat':'june_vcoat';
  return name}
/** Change into it, there and then */
function dress(){for(const n of['dale','june']){const a=G.world&&G.world.actors[n];if(!a)continue;const s=looks(n);if(a.sheet===s)continue;a.sheet=s;a.m=G.world.cache.json.get('p-'+s);a.base='p-'+s;a.draw();if(!window.FAST)burst(G.world,a.sx,a.sy-52,8,[0xffe08a,0xffffff],{r:18})}UI.inv()}
async function putOn(){S.wear=S.wear==='fez'?null:'fez';SND.step();dress();const n=S.n.fez=(S.n.fez||0)+1;
  if(S.wear)await T(n===1?'dale(s): It\'s a small red hat with a tassel on it, and I\'m carrying it off.':'dale(s): There he is.');else await T`dale: Letting the head breathe.`}
/** One remark each, the first time somebody sees the fez on him */
const FEZ={
  stosh:'stosh(s): Well, look at that. Lenny\'s hat. It hasn\'t moved in seventeen years, and now it\'s got a mouth under it.',
  marge:'marge(s): Oh, that\'s dreadful, dear. Don\'t change a thing.',
  teddy:'teddy(s): You got a FEZ? I\'ve been here since four!',
  hart1:'hart1(s): Tell my brother there\'s a new Badger.\nhart2: Tell him I\'ve got eyes.',hart2:'hart1(s): Tell my brother there\'s a new Badger.\nhart2: Tell him I\'ve got eyes.',
  dolores:'dolores(s): Tassel to the left, hon. To the right means you\'re in mourning.',
  june:'june: You\'re wearing that outside.\ndale(s): Jealous?\njune(s): I\'ve got the better hat, and it was yours.',
  dot:'dot(s): Sugar, there\'s a Badger on your head.',gus:'gus(s): Say, a lodge man! My uncle was a Badger. He was never any trouble until the goat.',
  snowman:'snowman: *He looks at your fez. You look at his. Something passes between you.*'};
async function noticed(who){if(S.wear!=='fez'||!FEZ[who]||F('fz_'+who))return;set('fz_'+who);if(who==='hart1')set('fz_hart2');if(who==='hart2')set('fz_hart1');await T(FEZ[who])}
