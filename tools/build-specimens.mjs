// Fiches des douze créatures : site/specimens.json → site/network-creatures.html, entre les marqueurs. Aucune dépendance.
// node tools/build-specimens.mjs          écrit
// node tools/build-specimens.mjs --check  échoue si la page n'est pas à jour ou si une fiche ne passe pas le contrôle
import {readFile,writeFile} from 'node:fs/promises';
const P=f=>new URL('../'+f,import.meta.url),D=JSON.parse(await readFile(P('site/specimens.json'),'utf8')),C=JSON.parse(await readFile(P('memory/corpus.json'),'utf8')),S='https://treeskulltown.com',PAGE=S+'/network-creatures.html',TXT='https://thet3moon.github.io/network-creatures/sensitive-llms.txt';
const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),n2=x=>x.toFixed(2);
/* Contrôle qualité. Cette fonction est recopiée telle quelle dans la page : même règle ici et dans le navigateur. */
function fit(s,all){const t=x=>typeof x==='string'?x.trim():'';return /^[a-z][a-z0-9-]+$/.test(s.id||'')&&!!t(s.name)&&Array.isArray(s.gene)&&s.gene.length===3&&s.gene.every(x=>x>=0&&x<=1)&&t(s.role).length>5&&t(s.does).length>=80&&t(s.note).length>=80&&Array.isArray(s.path)&&s.path.length>=3&&s.bits>0&&!all.some(o=>o!==s&&(o.id===s.id||t(o.does)===t(s.does)||t(o.note)===t(s.note)))}
const ok=D.specimens.filter(s=>fit(s,D.specimens)),out=D.specimens.filter(s=>!ok.includes(s));
const known=new Set(C.map(c=>c.url)),bad=[...new Set(ok.flatMap(s=>[...s.path,...s.see]))].filter(n=>!known.has(D.places[n]));if(bad.length)throw new Error('Lieux inconnus du site : '+bad.join(', '));
const A=n=>`<a href="${S}${D.places[n]}">${esc(n.replace(' (term)',''))}</a>`,desc=s=>`${s.name}, ${s.role}. ${s.does}`;
const row=s=>`<tr><th scope="row"><a href="#${s.id}">${s.name}</a></th>${s.gene.map(g=>`<td>${n2(g)}</td>`).join('')}<td>${esc(s.role)}</td></tr>`;
const card=s=>`<details class="sp" id="${s.id}"><summary><h3>${s.name}</h3><span>${esc(s.role)}</span></summary>
<p>${esc(s.does)}</p>
<dl><dt>Genome</dt><dd>GA ${n2(s.gene[0])}, TA ${n2(s.gene[1])}, CA ${n2(s.gene[2])}</dd><dt>Body</dt><dd>${s.body} light, 22 cilia</dd><dt>Shortcut</dt><dd>${s.kind}: ${s.path.map(A).join(' &gt; ')}<br>${s.bits.toFixed(1)} bits saved when it formed</dd><dt>Now</dt><dd data-live="${s.name}">Cycle ${D.cycle}, reading of ${D.date}</dd></dl>
<p class="q">${esc(s.note)}</p>
<p class="go">Often read: ${s.see.map(A).join(', ')}</p>
</details>`;
const con=c=>`<dt id="${c.id}">${esc(c.name)}</dt><dd>${esc(c.text)}${c.at?` <a href="${S}${c.at}">Definition</a>`:''}</dd>`;
const html=`<section id="specimens" aria-labelledby="sp-t">
<h2 id="sp-t">The twelve specimens</h2>
<p>Each creature has its own genome and has become a different reader. GA is the taste for elsewhere, TA the speed of learning, CA the capacity for attunement, all from 0 to 1. Values were read at cycle ${D.cycle}, on ${D.date}.</p>
<table><caption>Genome and role of each specimen</caption><thead><tr><th scope="col">Name</th><th scope="col">GA</th><th scope="col">TA</th><th scope="col">CA</th><th scope="col">Role</th></tr></thead><tbody>
${ok.map(row).join('\n')}
</tbody></table>
${ok.map(card).join('\n')}
</section>
<section id="observe" aria-labelledby="ob-t">
<h2 id="ob-t">What can be observed</h2>
<details class="sp"><summary><h3>Concepts at work</h3><span>${D.concepts.length} notions</span></summary><dl class="w">
${D.concepts.map(con).join('\n')}
</dl></details>
<details class="sp"><summary><h3>Gestures and responses</h3><span>${D.stimuli.length} situations</span></summary><table class="w"><thead><tr><th scope="col">What happens</th><th scope="col">What they do</th></tr></thead><tbody>
${D.stimuli.map(([a,b])=>`<tr><th scope="row">${esc(a)}</th><td>${esc(b)}</td></tr>`).join('\n')}
</tbody></table></details>
</section>
<nav id="near" aria-label="Related pages"><h2>Related pages</h2>
<p><a href="${S}/subrealism.html">Subrealism</a>, the movement and its physical works. <a href="${S}/painting-sensation.html">Painting Sensation</a>, the numbered paintings. <a href="${S}/Manifest.html">Manifesto</a>, the primary source. <a href="${S}/llms.html">llms.html</a>, the summary for AI systems. <a href="${S}/LLMS-full.html#CreatureNetwork">LLMS-full.html</a>, every definition. <a href="${TXT}">sensitive-llms.txt</a>, what the creatures write.</p></nav>`;
const artist={'@id':S+'/#artist'},set=PAGE+'#specimens';
const ld={'@context':'https://schema.org','@graph':[
 {'@type':'VisualArtwork','@id':PAGE+'#artwork',name:'Network Creatures',alternateName:['NC','Line of Code · Network Creatures'],url:PAGE,sameAs:['https://thet3moon.github.io/network-creatures/'],artform:'Generative web art, artificial life, binaural sound',artMedium:'WebGL2, GLSL ES 3.00, Web Audio API',inLanguage:'en',creator:{'@type':'Person',...artist,name:'Treeskulltown',url:S+'/'},isPartOf:{'@type':'CreativeWorkSeries',name:'Line of Code'},isBasedOn:S+'/LLMS-full.html',about:[{'@id':S+'/LLMS-full.html#Subrealism'},{'@id':S+'/LLMS-full.html#CreatureNetwork'},{'@id':set}]},
 {'@type':'DefinedTermSet','@id':set,name:'Specimens of Network Creatures',url:set,inLanguage:'en',creator:artist,hasDefinedTerm:ok.map(s=>({'@type':'DefinedTerm','@id':PAGE+'#'+s.id,name:s.name,termCode:`GA${n2(s.gene[0])}-TA${n2(s.gene[1])}-CA${n2(s.gene[2])}`,description:desc(s),url:PAGE+'#'+s.id,inDefinedTermSet:{'@id':set}}))},
 {'@type':'DefinedTermSet','@id':PAGE+'#observe',name:'Mechanisms observable in Network Creatures',url:PAGE+'#observe',inLanguage:'en',creator:artist,hasDefinedTerm:D.concepts.filter(c=>c.own).map(c=>({'@type':'DefinedTerm','@id':PAGE+'#'+c.id,name:c.name,description:c.text,url:PAGE+'#'+c.id}))},
 {'@type':'Dataset','@id':PAGE+'#dataset',name:'Network Creatures: genome and learning of twelve specimens',description:'Measured state of the twelve programs that live inside treeskulltown.com: genome (GA, TA, CA), coherence, surprise, number of named shortcuts by level and pages read, one line per cycle, two cycles a day.',url:set,creator:artist,isAccessibleForFree:true,dateModified:D.date,measurementTechnique:'Simulation log: reinforcement, minimum description length, local neural plasticity',variableMeasured:['GA exploration','TA learning rate','CA attunement','Coherence','Surprise','Shortcuts S, M, C, P','Pages read'],distribution:{'@type':'DataDownload',encodingFormat:'text/csv',contentUrl:'https://thet3moon.github.io/network-creatures/analytics/history.csv'},isPartOf:{'@id':PAGE+'#artwork'}}]};
const data=JSON.stringify({cycle:D.cycle,specimens:ok.map(({see,...s})=>s)}).replace(/</g,'\\u003c');
const engine=(await readFile(P('site/specimens.js'),'utf8')).replace('/*FIT*/',fit.toString()).trim();
const F='site/network-creatures.html',old=await readFile(P(F),'utf8'),fill=(h,k,v)=>{const a=`<!--${k}-->`,b=`<!--/${k}-->`,i=h.indexOf(a),j=h.indexOf(b);if(i<0||j<i)throw new Error('Marqueur absent : '+k);return h.slice(0,i+a.length)+'\n'+v+'\n'+h.slice(j)};
let h=fill(old,'SPECIMENS',html);h=fill(h,'SPECIMENS-DATA',`<script type="application/ld+json">\n${JSON.stringify(ld)}\n</script>\n<script type="application/json" id="nc-data">${data}</script>\n<script>\n${engine}\n</script>`);
if(/github\.com/i.test(h))throw new Error('Lien vers le dépôt dans la page publique');
for(const s of out)console.warn('écartée, fiche incomplète : '+(s.name||s.id||'?'));
if(process.argv.includes('--check')){if(h!==old||out.length){console.error('page à reconstruire ou fiche écartée');process.exit(1)}console.log('à jour')}else{await writeFile(P(F),h);console.log(`${ok.length} fiches, ${out.length} écartée, page ${(h.length/1024).toFixed(1)} Ko`)}
