// Fait vivre les créatures hors du navigateur. Aucune dépendance : Node ≥ 20 et le noyau extrait de index.html.
// Un cycle = lire le site → reprendre la mémoire → simuler → écrire memory/ et analytics/.
import {readFile,writeFile,mkdir,appendFile,access} from 'node:fs/promises';
const ROOT=new URL('../',import.meta.url),SITE=process.env.SITE||'https://treeskulltown.com',LIFE=Number(process.env.LIFE||1800),P=f=>new URL(f,ROOT);
const html=await readFile(P('index.html'),'utf8'),a=html.indexOf('/*CORE-BEGIN*/'),b=html.indexOf('/*CORE-END*/');
if(a<0||b<0)throw new Error('Noyau introuvable dans index.html (marqueurs CORE-BEGIN / CORE-END)');
const X=new Function(html.slice(a,b)+';return {K,Sim,buildSteles,readIndex,plain,dump,restore,hashOf,density,cut,sensitive}')();
const json=async f=>{try{return JSON.parse(await readFile(P(f),'utf8'))}catch(e){if(e.code==='ENOENT')return null;throw e}};
const get=async u=>{for(let k=0;k<3;k++){try{const r=await fetch(SITE+u,{headers:{'user-agent':'TreeskulltownNetworkCreatures/1.0 (+https://treeskulltown.com/network-creatures.html)'},signal:AbortSignal.timeout(20000)});if(r.ok)return {ok:true,text:await r.text()};if(r.status===404||r.status===410)return {ok:false,gone:true};}catch(e){/* réseau : nouvelle tentative */}await new Promise(r=>setTimeout(r,1500*(k+1)))}return {ok:false,gone:false}};
await mkdir(P('memory/'),{recursive:true});await mkdir(P('analytics/'),{recursive:true});

// 1. ossature. Si le site ne répond pas, dernier index connu : la vie continue, l'observation attend.
let corpus,live=false;const ix=await get('/LLMS-full.html');if(ix.ok){const c=X.readIndex(ix.text);if(c.length>20){corpus=c;live=true}}
if(!corpus)corpus=await json('memory/corpus.json');if(!corpus)throw new Error('Index illisible et aucun index enregistré');
const sim=new X.Sim(X.buildSteles(corpus)),prev=await json('memory/state.json');
if(prev&&!X.restore(sim,prev))throw new Error('memory/state.json illisible : arrêt pour ne pas l’écraser');
sim.epoch=(prev?.epoch||0)+1;sim.aff.begin();

// 2. observation : une requête à la fois, une par page
const kept=(await json('memory/pages.json'))||{pages:{}},seen={read:0,gone:[],unreachable:[],changed:[]};sim.on((t,d)=>{if(t==='changed')seen.changed.push(d.s.name)});
if(live)for(const s of sim.steles.filter(s=>s.page)){const r=await get(s.url);if(r.ok){const t=X.plain(r.text);kept.pages[s.name]={h:X.hashOf(t),d:+X.density(t).toFixed(3),t:X.cut(t,1600)};sim.learnPage(s,true,t);seen.read++}else if(r.gone){kept.pages[s.name]={gone:true};sim.learnPage(s,false);seen.gone.push(s.name)}else seen.unreachable.push(s.name);await new Promise(r=>setTimeout(r,250))}

// 3. vie
const end=sim.t+(prev?LIFE:Math.max(LIFE,X.K.WARMUP)),ev={};sim.on(t=>ev[t]=(ev[t]||0)+1);while(sim.t<end)sim.step(X.K.DT);
if(sim.creatures.some(c=>!Number.isFinite(c.x+c.y+c.z+c.coh+c.sur)))throw new Error('État non fini : rien n’est écrit');

// 4. écriture
const now=new Date().toISOString(),st=sim.stats(),row={date:now,epoch:sim.epoch,...st,pages_read:seen.read,pages_gone:seen.gone.length,pages_unreachable:seen.unreachable.length,pages_changed:seen.changed.length,osmoses:ev.osmose||0,rollbacks:ev.rollback||0,surprises:ev.surprise||0};
const txt=X.sensitive(sim,now.slice(0,16).replace('T',' ')+' UTC');if(/github/i.test(txt))throw new Error('sensitive-llms.txt : lien interdit, rien n’est écrit');
await writeFile(P('sensitive-llms.txt'),txt);await writeFile(P('memory/state.json'),JSON.stringify({...X.dump(sim),saved:now}));if(seen.read){kept.date=now;await writeFile(P('memory/pages.json'),JSON.stringify(kept))}await writeFile(P('memory/corpus.json'),JSON.stringify(corpus,null,1));
const csv=P('analytics/history.csv');try{await access(csv)}catch{await writeFile(csv,Object.keys(row).join()+'\n')}await appendFile(csv,Object.values(row).join()+'\n');
await writeFile(P('analytics/latest.json'),JSON.stringify({...row,gone:seen.gone,unreachable:seen.unreachable,changed:seen.changed,creatures:sim.creatures.map(c=>({name:c.name,level:sim.level(c),genome:c.gene,coherence:+c.coh.toFixed(3),surprise:+c.sur.toFixed(3),skills:c.mem.size,inherited:sim.inherited(c),dreams:c.W,rollbacks:c.rolls||0,doubt:+c.pen.toFixed(3),neurons:c.net.count().h,scars:c.net.count().c})),
  shortcuts:sim.lex.rules.filter(r=>r.carriers).sort((x,y)=>y.w-x.w).slice(0,20).map(r=>({name:r.name,level:r.proto?5:r.level,protocol:r.proto||null,myelin:+r.w.toFixed(2),carriers:r.carriers,origin:r.origin,route:r.body.map((j,k)=>j<0?'*('+r.slots[k].map(q=>sim.steles[q].name).join('|')+')':sim.steles[j].name)})),spores:sim.aff.cycle,journal:sim.log.slice(-20).map(e=>e.text)},null,1));
console.log(`époque ${sim.epoch} · ${live?'site lu':'site injoignable'} · ${seen.read} pages · niveau moyen ${st.level} · surprise ${st.surprise}`);
