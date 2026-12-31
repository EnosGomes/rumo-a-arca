{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const raiz=document.documentElement,sorteia=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const le=(k,p)=>{try{return JSON.parse(localStorage.getItem('rumo-a-arca-'+k))??p}catch{return p}},grava=(k,v)=>{try{localStorage.setItem('rumo-a-arca-'+k,JSON.stringify(v))}catch{}};
const calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
const BICHOS=[['Leões','#b85c00','Leão'],['Ovelhas','#bb2f78','Ovelha'],['Elefantes','#2a62b8','Elefante'],['Cavalos','#23763a','Cavalo']];
const NIVEIS=['Fácil','Médio','Difícil'],PUBLICO=['só as crianças respondem!','vez dos adolescentes e jovens!','vez dos adultos e dos mais velhos!'];
// g = grupo do tempo
const PROVAS=[
{n:'Perguntas',c:'#c2371f',g:'perg',quem:'escolham a resposta certa.',so:'Escolha a resposta certa.'},
{n:'Que cena é essa?',c:'#7b3fa8',g:'char',quem:'que história da Bíblia é essa?',so:'Que história da Bíblia é essa?'},
{n:'Mímica',c:'#0f7461',g:'mim',quem:'escolham quem vai fazer os gestos. O resto da equipe fecha os olhos!',so:'Treine os gestos ou chame alguém para adivinhar.'},
{n:'Quem sou eu?',c:'#1f5fae',g:'char',quem:'descubram o personagem. Tentem com poucas dicas!',so:'Descubra o personagem com poucas dicas.'},
{n:'Versículos',c:'#8a4b12',g:'perg',quem:'completem o versículo.',so:'Complete o versículo.'},
{n:'Verdade ou mentira',c:'#a02458',g:'perg',quem:'Todas as equipes jogam! No “já”, braço para cima se for verdade, braços cruzados se for mentira.',so:'É verdade ou é mentira?'}];
const FINAL={n:'Pergunta final',c:'#14304f',g:'char',quem:'Todas as equipes! Combinem baixinho e, no “já”, digam a resposta juntas.',so:'A última! Diga a resposta em voz alta.'};

/* ===== DESENHOS DAS CENAS (nível fácil) ===== */
// gente(x, y, tamanho, {r roupa, h cabelo, b barba, a braços, p pele, k coroa, m mulher}); x,y = entre os pés
const gente=(x,y,s,o={})=>{const r=o.r||'#c2502f',h=o.h||'#3a2416',p=o.p||'#c98d5e',b={cima:[-32,-86,32,-86],ora:[-3,-46,3,-46],lado:[-27,-26,27,-26],aponta:[-24,-28,40,-66],abre:[-40,-58,40,-58]}[o.a||'lado'];
return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-10-4h8v6h-10zM2-4h8l2 6H2z" fill="#6b3c1d"/><path d="M-14-54L${b[0]} ${b[1]}M14-54L${b[2]} ${b[3]}" stroke="${r}" stroke-width="10" stroke-linecap="round" fill="none"/><circle cx="${b[0]}" cy="${b[1]}" r="5.5" fill="${p}"/><circle cx="${b[2]}" cy="${b[3]}" r="5.5" fill="${p}"/><path d="M-22 0q4-34 7-54 15-12 30 0 3 20 7 54z" fill="${r}"/><path d="M4-61q7 2 11 7 3 20 7 54H8q2-34-4-61z" fill="#0002"/><path d="M-18-30h36l1 7h-38z" fill="#fff5"/>${o.m?`<path d="M-17-50q-6-46 17-46t17 46z" fill="${h}"/>`:''}<circle cy="-76" r="15" fill="${p}"/><path d="M-16-74q-2-19 16-19t16 19q-5-10-16-10t-16 10z" fill="${h}"/>${o.b?`<path d="M-15-76q2 8 15 8t15-8q3 26-15 28-18-2-15-28z" fill="${o.b}"/><path d="M-5-66q5 4 10 0" stroke="#7a3a26" stroke-width="2.4" fill="none" stroke-linecap="round"/>`:`<path d="M-6-69q6 6 12 0" stroke="#7a3a26" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}<circle cx="-6" cy="-77" r="2.2" fill="#1c120b"/><circle cx="6" cy="-77" r="2.2" fill="#1c120b"/>${o.k?'<path d="M-14-88l-2-16 9 7 7-10 7 10 9-7-2 16z" fill="#ffcf33"/>':''}</g>`};
const us=(b,x,y,w,h=w)=>`<use href="#${b}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
const ret=(x,y,w,h,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
const nuvem=(x,y,s,f='#fff')=>`<path transform="translate(${x} ${y}) scale(${s})" d="M0 30q-2-20 20-20 12-20 38-8 22-2 24 16 18 2 16 14H4z" fill="${f}"/>`;
const ondas=(y,f)=>`<path d="M0 ${y}q40-16 80 0t80 0 80 0 80 0 80 0 80 0 80 0 80 0V330H0z" fill="${f}"/>`;
const onde='#f6d58f',BRANCO={r:'#fbf6ea',b:'#5b3a22',h:'#5b3a22'};
const barco=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><path d="M-4-8v-120h8v120z" fill="#7a4520"/><path d="M8-124q62 34 62 96H8z" fill="#fff4dc"/><path d="M-8-116q-40 34-46 88h46z" fill="#e9d6ae"/><path d="M-90-16h180q-12 46-40 50h-100q-30-4-40-50z" fill="#a65f2a"/><path d="M-90-16h180l-4 12H-86z" fill="#cf8a4c"/></g>`;
const chuva=()=>`<g stroke="#cfe8f7" stroke-width="3" stroke-linecap="round">${Array.from({length:46},(_,i)=>{const x=i*137%660,y=i*71%250;return `<path d="M${x} ${y}l-6 20"/>`}).join('')}</g>`;
const CENAS={
arca:()=>ret(0,0,640,330,'#54728c')+nuvem(60,14,1.7,'#33495d')+nuvem(300,2,2.1,'#33495d')+nuvem(500,30,1.5,'#3d566c')+us('b0',160,72,84)+us('b2',384,72,84)+`<g>${us('arca',130,40,380,236)}</g>`+us('b1',278,20,64)+gente(214,160,.62,{r:'#d9b23a',h:'#eee',b:'#eee',a:'cima'})+ondas(262,'#1d6f96')+ondas(290,'#0f4f73')+chuva(),
eden:()=>ret(0,0,640,330,'#aee3f2')+'<circle cx="78" cy="62" r="34" fill="#ffd84a"/>'+'<path d="M0 230q160-40 320-14t320-10v124H0z" fill="#6fbf4d"/><path d="M290 290q14-70 4-140h58q-8 70 12 140z" fill="#8a5a2d"/><circle cx="250" cy="104" r="62" fill="#3b9444"/><circle cx="392" cy="104" r="62" fill="#2f8039"/><circle cx="320" cy="76" r="76" fill="#46a34c"/>'+[[262,96],[312,46],[366,82],[300,118],[404,122],[232,130]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="13" fill="#e2412e"/><path d="M${x} ${y-12}q4-8 9-8" stroke="#5a3512" stroke-width="3" fill="none"/>`).join('')+'<path d="M300 262q50-10 48-32t-46-26 4-40 62-22" stroke="#d7c12c" stroke-width="15" fill="none" stroke-linecap="round"/><ellipse cx="376" cy="140" rx="19" ry="13" fill="#d7c12c"/><circle cx="381" cy="136" r="3" fill="#222"/><path d="M394 143l13 2m-1 0l6-5m-6 5l6 5" stroke="#d1263a" stroke-width="3" fill="none"/>'+gente(150,288,1.35,{r:'#7fae3a',a:'lado',b:'#3a2416'})+gente(492,288,1.35,{r:'#7fae3a',m:1,h:'#6b3516',a:'aponta'})+'<g fill="#2f8039"><circle cx="106" cy="292" r="38"/><circle cx="160" cy="300" r="40"/><circle cx="204" cy="300" r="30"/><circle cx="444" cy="300" r="34"/><circle cx="494" cy="298" r="42"/><circle cx="544" cy="300" r="32"/></g><path d="M0 306h640v24H0z" fill="#57a43f"/>',
leoes:()=>ret(0,0,640,330,'#6b5a4c')+'<path d="M40 330V120Q60 20 320 16t280 104v210z" fill="#2c2430"/><path d="M262 18h116l54 312H208z" fill="#f7e3a033"/><path d="M40 300q280-24 560 0v30H40z" fill="#8c7455"/>'+us('b0',66,166,136)+us('b0',438,166,136)+us('b0',188,212,92)+us('b0',366,212,92)+gente(320,306,1.75,{r:'#2f7fc1',b:'#4a2c18',a:'ora'})+'<g fill="#a9b3bb">'+[52,130,208,418,496,574].map(x=>`<rect x="${x}" y="0" width="13" height="330" rx="5"/><rect x="${x}" y="0" width="4" height="330" fill="#d6dde2"/>`).join('')+'<rect y="34" width="640" height="15"/><rect y="34" width="640" height="4" fill="#d6dde2"/><rect y="304" width="640" height="13"/></g>',
golias:()=>ret(0,0,640,330,'#bfe6f4')+'<path d="M0 210q120-70 250-10t390-40v170H0z" fill="#d9b266"/><path d="M0 270q300-40 640 0v60H0z" fill="#b98c43"/>'+us('b1',30,198,72)+us('b1',92,214,62)+gente(212,300,.95,{r:'#5aa346',a:'cima'})+'<path d="M242 220q30-30 46-60" stroke="#6b3c1d" stroke-width="4" fill="none"/><circle cx="292" cy="154" r="9" fill="#5d6670"/><path d="M308 142l22-14M314 158l26-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/>'+gente(478,312,2.75,{r:'#7b3340',b:'#22140c',h:'#22140c',a:'abre'})+'<path d="M430 80q0-52 48-54 48 2 48 54l-14-10h-68z" fill="#c69a33"/><path d="M478 26q-6-22 14-22 18 4 14 28z" fill="#c2371f"/><path d="M430 168h96l6 62h-108z" fill="#c69a33"/><path d="M430 188h96M428 208h102" stroke="#8a6718" stroke-width="4"/><path d="M588 20v294" stroke="#6b3c1d" stroke-width="10"/><path d="M588-4l16 42h-32z" fill="#cfd8de"/><circle cx="366" cy="160" r="42" fill="#8f2f24"/><circle cx="366" cy="160" r="28" fill="#c69a33"/><circle cx="366" cy="160" r="9" fill="#8f2f24"/>',
peixe:()=>ret(0,0,640,330,'#a7dcee')+barco(118,112,.62)+ondas(120,'#2b93bd')+ret(0,170,640,160,'#1a75a0')+'<path d="M560 210q50-60 70-66-10 60 0 126-40-10-70-36z" fill="#2b5c84"/><path d="M190 214Q220 118 380 124q140 8 200 92-70 88-206 92-130 2-172-46l74-32z" fill="#3a76a4"/><path d="M204 262l72-32 60 34q90 30 230-34-66 78-192 78-126 0-170-46z" fill="#d5e8ef"/><path d="M190 214l86 16-72 32q-12-20-14-48z" fill="#8c2f3f"/><path d="M196 214l12 14 12-9 12 13 12-8 10 11M210 258l8-12 12 6 8-12 12 5 8-10" stroke="#fff" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="336" cy="180" r="15" fill="#fff"/><circle cx="332" cy="182" r="8" fill="#14283a"/><path d="M420 262q30 40 70 34-30-20-34-52z" fill="#2b5c84"/><path d="M372 122q-20-30-44-26M372 122q0-34 22-42M372 122q22-22 44-18" stroke="#e7f6fb" stroke-width="7" fill="none" stroke-linecap="round"/>'+`<g transform="rotate(-62 150 250)">${gente(150,280,.85,{r:'#e0a030',b:'#4a2c18',a:'cima'})}</g>`+'<g fill="#fff8"><circle cx="86" cy="196" r="7"/><circle cx="70" cy="222" r="5"/><circle cx="104" cy="176" r="4"/></g>',
natal:()=>ret(0,0,640,330,'#142a55')+'<g fill="#fff">'+[[40,40],[96,90],[520,40],[588,96],[180,30],[460,80],[614,30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')+'</g><path d="M320 4l9 30 30 4-26 15 6 34-19-24-19 24 6-34-26-15 30-4z" fill="#ffe66b"/><path d="M314 88h12l70 140H244z" fill="#ffe66b33"/><path d="M130 146L320 74l190 72-10 20-180-66-180 66z" fill="#8f5527"/><path d="M160 158h16v150h-16zM464 158h16v150h-16z" fill="#74431d"/><path d="M0 294h640v36H0z" fill="#8a6a3a"/>'+gente(238,300,1.35,{r:'#3f7fc6',m:1,h:'#e9f2fa',a:'ora'})+gente(404,300,1.45,{r:'#8a5a2d',b:'#4a2c18',a:'ora'})+'<path d="M272 252h96l-14 34h-68z" fill="#a8672f"/><path d="M280 286l-10 22M360 286l10 22" stroke="#a8672f" stroke-width="9"/><path d="M266 254q14-22 54-20t54 20z" fill="#f2cf5a"/><ellipse cx="326" cy="238" rx="30" ry="13" fill="#fff"/><circle cx="298" cy="234" r="13" fill="#d9a072"/><path d="M294 236q4 4 8 0" stroke="#7a3a26" stroke-width="2" fill="none"/>'+us('b1',66,212,98)+us('b3',494,196,116),
mar:()=>ret(0,0,640,330,'#bfe6f4')+'<path d="M190 130h260l130 200H60z" fill="#e8c98a"/><path d="M0 40q90-30 170 10 50 40 34 90L120 330H0zM640 40q-90-30-170 10-50 40-34 90l84 190h120z" fill="#1c7fae"/><path d="M0 40q90-30 170 10 50 40 34 90M640 40q-90-30-170 10-50 40-34 90" stroke="#e9f8fd" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M20 120q70-20 130 20M10 200q60-20 110 14M620 120q-70-20-130 20M630 200q-60-20-110 14" stroke="#59b3d6" stroke-width="7" fill="none" stroke-linecap="round"/><g fill="#ffb13d"><path d="M60 170l24-11v22zM86 170l-32 12q-14-12 0-24z"/><path d="M572 240l-24-11v22zM546 240l32 12q14-12 0-24z"/></g>'+[[270,170,.42,'#8a4b12'],[300,176,.45,'#7b3fa8'],[332,170,.42,'#23763a'],[364,178,.46,'#b85c00'],[284,210,.6,'#bb2f78'],[380,214,.62,'#2a62b8']].map(([x,y,s,r])=>gente(x,y,s,{r})).join('')+gente(322,318,1.6,{r:'#b8402c',h:'#eee',b:'#eee',a:'cima'})+'<path d="M376 158l-6 160" stroke="#6b3c1d" stroke-width="9" stroke-linecap="round"/>',
arvore:()=>ret(0,0,640,330,'#bfe6f4')+'<path d="M0 270q320-30 640 0v60H0z" fill="#d9b266"/><path d="M106 300q24-90 6-170h50q-6 40 6 70l90-34 8 18-92 50q0 40 12 66z" fill="#8a5a2d"/><circle cx="90" cy="96" r="62" fill="#3b9444"/><circle cx="186" cy="84" r="60" fill="#2f8039"/><circle cx="136" cy="56" r="60" fill="#46a34c"/><circle cx="276" cy="148" r="34" fill="#3b9444"/>'+gente(220,190,.95,{r:'#c9a227',a:'aponta',b:'#3a2416'})+gente(420,308,1.6,{...BRANCO,a:'abre'})+gente(520,304,1.3,{r:'#23763a',b:'#2a180d'})+gente(578,308,1.35,{r:'#7b3fa8',m:1,h:'#c9b6e2'})+gente(330,304,1.25,{r:'#2a62b8',b:'#777',h:'#777'}),
ovelha:()=>ret(0,0,640,330,'#ffd9a0')+'<circle cx="320" cy="120" r="46" fill="#fff0b8"/><path d="M0 170q90-60 210-10t430-30v200H0z" fill="#8fc25a"/><path d="M0 250q200-50 640-10v90H0z" fill="#69a63f"/>'+[[14,128],[66,118],[118,132],[40,162],[96,166],[150,160]].map(([x,y])=>us('b1',x,y,56)).join('')+gente(300,300,1.6,{r:'#8a5a2d',b:'#4a2c18',a:'aponta'})+'<path d="M258 322V176q0-26 22-24 16 4 12 22" stroke="#5a3512" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M430 330q-10-70 40-96t96-14 74 30v80z" fill="#8d8f8a"/><path d="M520 330q0-70 46-110 60 4 74 30v80z" fill="#6f726e"/>'+us('b1',472,136,112)+'<g stroke="#3f7d2c" stroke-width="8" fill="none"><path d="M430 316q40-50 90-30t100-14"/><path d="M458 292l-8-16M500 284l4-18M548 292l10-16"/></g>',
aguas:()=>ret(0,0,640,330,'#24406e')+'<circle cx="540" cy="62" r="36" fill="#f7eec2"/>'+nuvem(60,30,1.5,'#3d5c8e')+'<path d="M380 40h60l40 240H330z" fill="#fff6c21f"/>'+ondas(200,'#2f78a8')+gente(94,180,.75,{r:'#b85c00',a:'cima',b:'#2a180d'})+gente(216,180,.75,{r:'#23763a',a:'cima'})+barco(158,192,.92)+ondas(242,'#1d5f8c')+gente(420,272,1.7,{...BRANCO,a:'abre'})+'<ellipse cx="420" cy="276" rx="62" ry="9" fill="#bfe3f3"/><path d="M340 292q40-12 80 0t80 0" stroke="#bfe3f3" stroke-width="5" fill="none"/>'+ondas(300,'#134766')};
const desenho=k=>`<svg class="desenho" viewBox="0 0 640 330" role="img" aria-label="Desenho da cena">${CENAS[k]()}</svg>`;

/* ===== SOM ===== */
const sons=Object.assign({efeitos:80,musica:50,comEfeitos:true,comMusica:true},le('sons',{})),CH={efeitos:'comEfeitos',musica:'comMusica'},canal={};
let ac=null,prox=0,passo=0,noFilme=true;
const volume=q=>sons[CH[q]]?(sons[q]/100)**1.5:0;
function ligaSom(){if(ac){if(!document.hidden)ac.resume();return}
 try{ac=new(window.AudioContext||window.webkitAudioContext)();const f=ac.createDynamicsCompressor();f.connect(ac.destination);
 for(const q in CH){canal[q]=ac.createGain();canal[q].gain.value=volume(q);canal[q].connect(f)}
 document.addEventListener('visibilitychange',()=>document.hidden?ac.suspend():ac.resume());prox=ac.currentTime+.1}catch{ac=null}}
function mudaSom(m){Object.assign(sons,m);grava('sons',sons);if(ac)for(const q in CH)canal[q].gain.setTargetAtTime(volume(q),ac.currentTime,.03);pintaSom()}
function nota(f0,f1,dur,vol=.2,tipo='sine',em=0,q='efeitos'){if(!ac)return;const t=ac.currentTime+em,o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(canal[q]);o.start(t);o.stop(t+dur+.02)}
function ruido(dur,vol,f0,f1){if(!ac)return;const t=ac.currentTime,b=ac.createBuffer(1,ac.sampleRate*dur,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;f.type='lowpass';f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+dur*.15);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(canal.efeitos);s.start()}
const S_={abre:()=>[392,523,659].forEach((f,i)=>nota(f,f,.2,.2,'triangle',i*.08)),certo:()=>[523,659,784,1047].forEach((f,i)=>nota(f,f,.35,.25,'triangle',i*.1)),errado:()=>{nota(260,150,.35,.2,'square');nota(180,100,.5,.2,'square',.25)},tique:()=>nota(900,880,.06,.15),fim:()=>[392,523,659,784,659,784,1047].forEach((f,i)=>nota(f,f,.4,.25,'triangle',i*.16)),ouro:()=>[784,988,1175,1568].forEach((f,i)=>nota(f,f,.3,.2,'sine',i*.07)),tempo:()=>{nota(440,430,.3,.25,'sawtooth');nota(440,300,.7,.25,'sawtooth',.35)},
 pingo:()=>nota(1500,500,.12,.25),trovao:()=>{ruido(1.6,.9,900,60);nota(90,35,1.2,.4)},onda:()=>ruido(2.4,.6,300,1600),pulo:()=>nota(300,700,.18,.2,'triangle'),tombo:()=>{nota(700,120,.5,.25,'triangle')},porta:()=>{nota(120,45,.35,.6);ruido(.25,.5,700,90)},bate:()=>nota(180,70,.16,.35)};
const MEL=[0,4,7,4,9,7,4,2, 5,9,12,9,7,4,2,0, 7,4,2,4,7,11,9,7, 5,4,2,4,0,7,4,0],BX=[0,0,5,5,7,7,5,0],hz=n=>261.6*2**(n/12);
setInterval(()=>{if(!ac||ac.state!=='running'||noFilme||(aberto('pausa')&&!aberto('som'))){if(ac)prox=ac.currentTime+.1;return}
 if(prox<ac.currentTime)prox=ac.currentTime+.05;
 while(prox<ac.currentTime+.3){const em=prox-ac.currentTime,n=MEL[passo%32];if(passo%32%4!==3||passo%64>32)nota(hz(n),hz(n),.3,.13,'triangle',em,'musica');if(passo%4===0){const b=BX[(passo>>2)%8]-12;nota(hz(b),hz(b),.6,.16,'sine',em,'musica')}passo++;prox+=Q&&Q.corre&&Q.rest<=10?.2:.25}},100);
function pintaSom(){for(const i of document.querySelectorAll('#som input')){i.value=sons[i.dataset.q];i.nextElementSibling.textContent=sons[i.dataset.q]+'%'}
 for(const b of document.querySelectorAll('#som .lin button')){const l=sons[CH[b.dataset.q]];b.textContent=l?'Ligado':'Desligado';b.setAttribute('aria-pressed',l)}
 $('dois').textContent=sons.comEfeitos||sons.comMusica?'Desligar os dois':'Ligar os dois'}

/* ===== ESTADO ===== */
let cfg=Object.assign({q:3,l:3,nivel:3,eq:[0,1,2,3].map(b=>({b,n:''})),t:{perg:30,char:45,mim:60},auto:true},le('cfg2',{})),J=null,Q=null,tela='menu';
const aberto=i=>$(i).open,guarda=()=>grava('jogo2',J&&J.fase!=='fim'?{J,Q}:null),solo=()=>J?.times.length===1;
const bicho=b=>`<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#b${b}"/></svg>`;
const cor=i=>BICHOS[J.times[i].b][1],valor=r=>(r+1)*10,movel=/Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)&&!/TV/i.test(navigator.userAgent);
let ajuda=!movel&&le('ajuda',true);
function vai(t){tela=t;if(t==='carta')document.querySelectorAll('.conf').forEach(e=>e.remove());for(const i of['menu','painel','carta','fim'])$(i).hidden=i!==t;scrollTo(0,0)}
const TEMPOS=[0,10,15,20,30,45,60,90,120,180],diz=s=>s?(s<60?s+' s':s%60?(s/60|0)+' min '+s%60+' s':s/60+' min'):'Sem limite';

const chip=(k,v,t,at)=>`<button type="button" data-k="${k}" data-v="${v}" aria-pressed="${v===at}">${t}</button>`;
function menu(){vai('menu');Q=null;J=null;
 $('qtd').innerHTML=chip('q',1,'Sozinho',cfg.q)+[2,3,4].map(n=>chip('q',n,n,cfg.q)).join('');
 $('niv').innerHTML=chip('nivel',3,'Todos juntos',cfg.nivel)+NIVEIS.map((n,i)=>chip('nivel',i,n,cfg.nivel)).join('');
 $('nivTxt').textContent=['Para crianças: histórias conhecidas e cenas desenhadas.','Para adolescentes: personagens e histórias com mais detalhes.','Para adultos e idosos com bastante tempo na fé.','Mistura os três níveis: há cartas para crianças, jovens e adultos.'][cfg.nivel];
 $('tam').innerHTML=[[2,'10 min'],[3,'20 min'],[4,'30 min'],[5,'40 min']].map(([n,t])=>chip('l',n,t,cfg.l)).join('');
 $('nomes').innerHTML=cfg.eq.slice(0,cfg.q).map((e,i)=>`<div><button type="button" data-troca="${i}" aria-label="Trocar o animal: ${BICHOS[e.b][2]}">${bicho(e.b)}</button><input type="text" id="nome${i}" maxlength="14" aria-label="Nome ${cfg.q===1?'do jogador':'da equipe '+(i+1)}" placeholder="${BICHOS[e.b][cfg.q===1?2:0]}" value="${esc(e.n)}"></div>`).join('');
 $('resTempo').textContent=`Tempo: perguntas ${diz(cfg.t.perg)}, charadas ${diz(cfg.t.char)}, mímica ${diz(cfg.t.mim)}`;
 $('continua').hidden=!le('jogo2',null)}
function pintaTempos(){$('lTempo').innerHTML=[['perg','Perguntas','Perguntas, versículos e verdade ou mentira'],['char','Charadas','Cenas, quem sou eu e pergunta final'],['mim','Mímica','Depois que o segredo some']].map(([k,n,d])=>`<div class="pts"><span><b>${n}</b><br><small>${d}</small></span><button type="button" data-tp="${k}" data-d="-1" aria-label="Menos tempo: ${n}">−</button><output>${diz(cfg.t[k])}</output><button type="button" data-tp="${k}" data-d="1" aria-label="Mais tempo: ${n}">+</button></div>`).join('');$('auto').textContent=cfg.auto?'O tempo começa sozinho':'O apresentador inicia o tempo';$('auto').setAttribute('aria-pressed',cfg.auto)}
// nível de cada carta, por linha
const nivelDe=(c,r)=>cfg.nivel<3?cfg.nivel:cfg.l===2?(r?1+c%2:0):[0,0,0,[0,1,2],[0,0,1,2],[0,0,1,1,2]][cfg.l][r];
function novo(){const usadas=le('usadas2',{}),nv=cfg.nivel<3?cfg.nivel:Math.random()*3|0;
 J={fase:'painel',vez:0,misto:cfg.nivel===3,times:cfg.eq.slice(0,cfg.q).map(e=>({n:e.n.trim()||BICHOS[e.b][cfg.q===1?2:0],b:e.b,p:0})),fq:[nv,Math.random()*2|0],
 grade:PROVAS.map((_,c)=>{const col=[];for(let r=0;r<cfg.l;r++){const n=nivelDe(c,r),k=c+'-'+n,ja=col.filter(x=>x.n===n).map(x=>x.i);let u=usadas[k]||[],livre=[...Array(10).keys()].filter(i=>!u.includes(i)&&!ja.includes(i));
   if(!livre.length){u=ja;livre=[...Array(10).keys()].filter(i=>!ja.includes(i))}const i=sorteia(livre)[0];usadas[k]=[...u,i];col.push({i,n})}return col})};
 grava('usadas2',usadas);
 for(const k of sorteia([...Array(6*cfg.l).keys()]).slice(0,2))J.grade[k/cfg.l|0][k%cfg.l].ouro=1;
 painel()}
function painel(){vai('painel');Q=null;guarda();const t=J.times[J.vez];
 $('vez').innerHTML=bicho(t.b)+`<span>${esc(t.n)}, ${solo()?'escolha':'escolham'} uma carta!</span>`;
 $('grade').innerHTML=PROVAS.map((c,ci)=>`<div style="--c:${c.c}"><h3>${c.n}</h3>${J.grade[ci].map((k,r)=>`<button type="button" data-c="${ci}" data-r="${r}" ${k.feito?'disabled':''} aria-label="${c.n}, ${valor(r)} pontos, ${NIVEIS[k.n]}">${k.feito?'':`<span>${valor(r)}${J.misto?`<small>${NIVEIS[k.n]}</small>`:''}</span>`}</button>`).join('')}</div>`).join('');
 pista();requestAnimationFrame(()=>$('grade').querySelector('button:enabled')?.focus({preventScroll:true}))}
let antes=[];
function pista(){const l=J.grade[0].length,meta=Math.max(6*l*(l+1)*5/J.times.length*(solo()?1:1.15),...J.times.map(t=>t.p)),x=J.times.map(t=>Math.max(0,t.p/meta)),el=$('pista');
 el.style.setProperty('--h',J.times.length>3?'2.5rem':J.times.length>2?'3.2rem':J.times.length>1?'4.4rem':'7rem');el.style.setProperty('--w',el.clientWidth+'px');
 el.innerHTML=J.times.map((t,i)=>`<div><p class="${i===J.vez?'vez':''}" style="--c:${cor(i)};--x:${antes[i]??0}">${bicho(t.b)}<span>${esc(t.n)}: ${t.p}</span></p></div>`).join('');
 requestAnimationFrame(()=>requestAnimationFrame(()=>{el.querySelectorAll('p').forEach((p,i)=>p.style.setProperty('--x',x[i]));antes=x}))}
addEventListener('resize',()=>$('pista').style.setProperty('--w',$('pista').clientWidth+'px'));

/* ===== CARTA ===== */
const prova=()=>Q.final?FINAL:PROVAS[Q.c],todos=()=>!solo()&&(Q.final||Q.c===5),pontos=()=>Q.final?50:valor(Q.r)*(J.grade[Q.c][Q.r].ouro?2:1),nivel=()=>Q.final?J.fq[0]:J.grade[Q.c][Q.r].n;
// transforma a pergunta do banco em: q texto, o opções, a resposta, e emojis, s desenho, d dicas, h ajuda, x explicação, r referência
function perg(){if(Q.final){const [q,a,r]=FINAIS[J.fq[0]][J.fq[1]];return{q,a,r}}
 const n=nivel(),p=BANCO[Q.c][n][J.grade[Q.c][Q.r].i];
 if(Q.c===0||Q.c===4)return{q:p[0],o:p[1].split('|'),r:p[2]};
 if(Q.c===1)return{[n?'e':'s']:p[0],a:p[1],r:p[2],h:p[3]};
 if(Q.c===2)return{a:p[0],r:p[1]};
 if(Q.c===3)return{d:p[0].split('|'),a:p[1],r:p[2]};
 return{q:p[1],a:p[0]?'Verdade!':'Mentira!',r:p[2],x:p[3],o:solo()?(p[0]?['Verdade','Mentira']:['Mentira','Verdade']):null,v:p[0]}}
const tempoDa=()=>cfg.t[prova().g];
function prepara(o){Q=Object.assign({resp:J.vez,fora:[],tent:0,dicas:1,ver:1,corre:0,fim:0,quem:[]},o);Q.s=Q.rest=tempoDa();if(cfg.auto&&Q.s&&Q.c!==2)Q.corre=1;
 const p=perg();if(p.o)Q.ord=p.o.length===2?(p.v?[0,1]:[1,0]):sorteia([0,1,2,3])}
function abre(c,r){prepara({c,r,ver:c===2?0:1});J.grade[c][r].ouro?S_.ouro():S_.abre();vai('carta');carta()}
function abreFinal(){J.fase='final';prepara({final:1});S_.ouro();vai('carta');carta()}
const maxTent=()=>solo()?1:Math.min(J.times.length,perg().o?3:9);
function carta(){const c=prova(),p=perg(),n=J.times[Q.resp],ouro=!Q.final&&J.grade[Q.c][Q.r].ouro,so=solo();$('carta').style.setProperty('--c',c.c);
 $('cat').textContent=c.n;$('vale').textContent=(Q.final?'':NIVEIS[nivel()]+' · ')+(ouro?`Em dobro! Vale ${pontos()}`:`Vale ${pontos()}`);
 $('quem').textContent=Q.fim?(todos()?'Marquem as equipes que acertaram.':Q.ganhou!=null?`${J.times[Q.ganhou].n}: mais ${pontos()} pontos!`:p.o?(so?'Não foi desta vez. Veja a resposta certa.':'Ninguém acertou desta vez.'):so?'Você acertou?':'Quem acertou?')
  :so?c.so:todos()?c.quem:Q.tent?`${n.n}: agora é a chance de vocês! Podem ficar com os pontos.`:J.misto&&Q.c!==2?`${n.n}: ${PUBLICO[nivel()]}`:`${n.n}: ${c.quem}`;
 let m='';
 if(p.q)m+=`<h2 class="perg">${esc(p.q)}</h2>`;
 if(p.s)m+=desenho(p.s);
 if(p.e)m+=`<div class="emo">${p.e}</div>`;
 if(p.h&&Q.dicas>1&&!Q.fim)m+=`<p class="dica">Dica: ${p.h}</p>`;
 if(p.d)m+=`<ol>${p.d.slice(0,Q.fim?3:Q.dicas).map(d=>`<li>${d}</li>`).join('')}</ol>`;
 if(p.o)m+=`<div class="ops">${Q.ord.map((o,i)=>`<button type="button" data-o="${o}" class="${Q.fim&&!o?'ok':Q.fora.includes(o)?'no':''}" ${Q.fim||Q.fora.includes(o)?'disabled':''}><b>${i+1}</b>${p.o[o]}</button>`).join('')}</div>`;
 if(Q.c===2&&!Q.fim)m+=Q.ver===1?`<p class="ref">${so?'O seu segredo é:':'Só quem vai fazer a mímica olha!'}</p><h2 class="perg">${p.a}</h2><p class="ref">Some em <span id="some">6</span> segundos</p>`:Q.ver===2?`<h2 class="perg">Valendo! Sem falar e sem apontar objetos.</h2>`:`<h2 class="perg">${so?'Pronto para a mímica?':'Olhos fechados?'}</h2><p class="ref">O segredo aparece por 6 segundos${so?'.':', só para quem vai fazer os gestos.'}</p>`;
 if(Q.fim){if(!p.o)m+=`<h2 class="resp">${p.a}</h2>`;if(p.x)m+=`<p class="ref">${p.x}</p>`;m+=`<p class="ref">${p.r}</p>`}
 $('meio').innerHTML=m;$('meio').classList.toggle('com',!!p.s);
 const bt=(a,t,f)=>`<button type="button" ${f?'class="f"':''} data-a="${a}">${t}</button>`,acabou=Q.s&&Q.rest<=0;let a='';
 if(!Q.fim){if(Q.c===2&&Q.ver<2)a+=Q.ver?'':bt('segredo','Mostrar o segredo',1);
  else{if(Q.s)a+=bt('tempo',Q.corre?'Parar o tempo':acabou?'Dar mais tempo':Q.rest<Q.s?'Continuar o tempo':'Iniciar o tempo');
   if(p.d&&Q.dicas<3)a+=bt('dica','Mais uma dica');if(p.h&&Q.dicas<2)a+=bt('dica','Pedir uma dica');
   if(!so&&!todos()&&Q.c!==2&&Q.tent<maxTent()-1)a+=bt('passa','Passar a vez',acabou);a+=bt('resposta','Mostrar resposta',!p.o&&!acabou)}
  if(!Q.final)a+=bt('fecha','Voltar ao painel')}
 else if(todos())a=J.times.map((t,i)=>eq(t,i,Q.quem.includes(i))).join('')+bt('paga',Q.final?'Ver o resultado':'Continuar',1);
 else if(p.o||Q.ganhou!=null)a=bt('segue',Q.final?'Ver o resultado':'Continuar',1);
 else if(so)a=bt('acertei','Acertei',1)+bt('segue','Errei');
 else a=J.times.map((t,i)=>eq(t,i)).join('')+bt('segue','Ninguém');
 $('acoes').innerHTML=a;pintaTempo();pintaAjuda();
 (Q.fim&&$('acoes').querySelector(`[data-t="${Q.resp}"]:not([aria-pressed])`)||$('meio').querySelector('.ops button:enabled')||$('acoes').querySelector('.f')||$('acoes').querySelector('button'))?.focus({preventScroll:true});guarda()}
const eq=(t,i,m)=>`<button type="button" class="eq" data-t="${i}" ${m!=null?`aria-pressed="${m}"`:''} style="--k:${cor(i)}">${bicho(t.b)}${esc(t.n)}</button>`;
function pintaTempo(){const on=!Q.fim&&Q.s&&(Q.corre||Q.rest<Q.s);$('tempo').hidden=!on;if(on){$('tempo').firstElementChild.style.transform=`scaleX(${Q.rest/Q.s})`;$('tempo').lastElementChild.textContent=Q.rest>0?Math.ceil(Q.rest)+' s':'Tempo esgotado!'}}
function pintaAjuda(){const el=$('ajuda');el.hidden=!ajuda;const L=[];if(Q){const p=perg(),pode=!(Q.c===2&&Q.ver<2);
  if(!Q.fim){if(p.o)L.push(['1 a '+p.o.length,'escolhe a opção']);if(pode){if(Q.s)L.push(['T','tempo']);L.push(['R','resposta'])}if(p.d&&Q.dicas<3||p.h&&Q.dicas<2)L.push(['D','dica'])}
  else if(todos()||(!p.o&&Q.ganhou==null&&!solo()))L.push(['1 a '+J.times.length,'marca a equipe']);
  L.push(['Setas e Enter','escolhem'],['Esc','pausa'])}
 el.innerHTML=L.map(([k,t])=>`<span><kbd>${k}</kbd> ${t}</span>`).join('')}
const premia=i=>{Q.ganhou=i;Q.quem=[i];J.times[i].p+=pontos();S_.certo();confete(cor(i))};
function outra(){Q.tent++;if(Q.tent>=maxTent()){Q.fim=1;Q.corre=0}else{Q.resp=(Q.resp+1)%J.times.length;Q.rest=Q.s;Q.corre=cfg.auto&&Q.s?1:0}}
function escolhe(o){if(Q.fim||Q.fora.includes(o))return;
 if(o===0){Q.fim=1;Q.corre=0;premia(Q.resp)}else{Q.fora.push(o);S_.errado();outra()}carta()}
function segue(){if(Q.final){J.fase='fim';return fim()}J.grade[Q.c][Q.r].feito=1;J.vez=(J.vez+1)%J.times.length;
 if(J.grade.every(c=>c.every(k=>k.feito)))abreFinal();else painel()}
function acao(a){const p=perg();
 if(a==='tempo'&&Q.s){if(Q.rest<=0)Q.rest=Q.s;Q.corre=Q.corre?0:1;carta()}
 if(a==='dica'&&!Q.fim&&(p.d&&Q.dicas<3||p.h&&Q.dicas<2)){Q.dicas++;S_.abre();carta()}
 if(a==='resposta'){Q.fim=1;Q.corre=0;S_.abre();carta()}
 if(a==='passa'){S_.tique();outra();carta()}
 if(a==='segredo'){Q.ver=1;Q.some=6;S_.tique();carta()}
 if(a==='fecha')painel();
 if(a==='segue')segue();
 if(a==='acertei'){premia(0);carta()}
 if(a==='paga'){for(const i of Q.quem)J.times[i].p+=pontos();if(Q.quem.length)S_.certo();segue()}}
function marca(i){if(i>=J.times.length||solo())return;if(todos()){Q.quem=Q.quem.includes(i)?Q.quem.filter(x=>x!==i):[...Q.quem,i];S_.tique();carta();$('acoes').querySelector(`[data-t="${i}"]`).focus()}else if(Q.ganhou==null){premia(i);carta()}}
let ult=performance.now();
setInterval(()=>{const g=performance.now(),d=(g-ult)/1000;ult=g;if(!Q||tela!=='carta'||noFilme||document.querySelector('dialog[open]')||document.hidden)return;
 if(Q.c===2&&Q.ver===1&&!Q.fim){Q.some=(Q.some??6)-d;if(Q.some<=0){Q.ver=2;Q.corre=Q.s?1:0;S_.abre();carta()}else if($('some'))$('some').textContent=Math.ceil(Q.some);return}
 if(!Q.corre)return;const a=Math.ceil(Q.rest);Q.rest=Math.max(0,Q.rest-d);const b=Math.ceil(Q.rest);if(b<a&&b<=5&&b>0)S_.tique();
 if(Q.rest<=0){Q.corre=0;S_.tempo();carta()}pintaTempo()},200);

function fim(){vai('fim');Q=null;guarda();const mx=Math.max(...J.times.map(t=>t.p)),g=J.times.filter(t=>t.p===mx),l=J.grade[0].length;
 $('ganhou').textContent=solo()?`${g[0].n} chegou à arca!`:g.length>1?'Empate: '+g.map(t=>t.n).join(' e ')+'!':`Vitória da equipe ${g[0].n}!`;
 $('fimTxt').textContent=solo()?`Você fez ${mx} pontos. Feliz Ano Novo!`:'Todo mundo entrou na arca. Feliz Ano Novo!';
 $('podio').innerHTML=J.times.map((t,i)=>`<div>${bicho(t.b)}<section style="--c:${cor(i)};--h:${6+10*(mx>0?Math.max(0,t.p)/mx:1)}rem"><b>${t.p}</b>${esc(t.n)}</section></div>`).join('');
 S_.fim();confete();setTimeout(confete,900);$('denovo').focus({preventScroll:true})}
function confete(c){if(calmo)return;const cs=[typeof c==='string'?c:'#e2412e','#ffcf33','#fff','#4a9be0','#63c363'];
 for(let i=0;i<50;i++){const e=document.createElement('i');e.className='conf';e.style.cssText=`left:${Math.random()*100}vw;background:${cs[i%5]};--dx:${Math.random()*200-100}px;animation-delay:${Math.random()*.6}s`;document.body.append(e);setTimeout(()=>e.remove(),3400)}}

/* ===== INTRO: O DILÚVIO ===== */
const Intro=(()=>{
 const mundo=$('iMundo'),cv=$('iChuva'),cx=cv.getContext('2d'),suave=k=>k*k*(3-2*k),mix=(a,b,k)=>a+(b-a)*k;
 let i=-1,t=0,feitas=0,ativo=false,raf=0,ant=0,total=0,choque=0,chove=0,escuro=0;
 const at={};
 function ator(id,html,w,h=w){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;mundo.append(g);at[id]={g,w,h,x:0,y:700,r:0,sx:1,sy:1,op:1}}
 $('iMundo').innerHTML='<rect x="-6000" y="700" width="14000" height="3000" fill="#7fb04a"/><path d="M-6000 700q500-90 1000 0t1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0 1000 0V760H-6000z" fill="#93c257"/><path d="M-6000 760h14000v3000H-6000z" fill="#6a9a3b"/>'+[-300,180,1180,1500,4200].map((x,k)=>`<g transform="translate(${x} ${k%2?690:715})"><path d="M-14 0l6-110h16l6 110z" fill="#7a4a22"/><circle cy="-160" r="74" fill="#3b8f3f"/><circle cx="46" cy="-120" r="48" fill="#2f7d38"/></g>`).join('');
 const bi=(b,w)=>us('b'+b,-w/2,-w,w);
 ator('arca',us('arca',-420,-520,840,520),840,520);
 ator('noe',gente(0,0,1.7,{r:'#d9b23a',h:'#eee',b:'#eee',a:'cima'}),80);
 ator('cavalo',bi(3,190),190);ator('elefante',bi(2,210),210);ator('ovelha',bi(1,150),150);ator('leao',bi(0,180),180);
 ator('poca','<ellipse rx="110" ry="16" fill="#5b88a8"/><ellipse cx="-20" cy="-3" rx="50" ry="5" fill="#a9cbe0"/>',10);
 ator('gota','<path d="M0-34q18 24 0 34-18-10 0-34z" fill="#8fd3f5"/>',10);
 ator('mar','<path d="M-6000 60q50-26 100 0'+'t100 0'.repeat(139)+'V3000H-6000z" fill="#17739e"/><path d="M-6000 130q80-26 160 0'+'t160 0'.repeat(86)+'V3000H-6000z" fill="#0f5a80"/>',10);
 ator('onda','<path d="M-5000 900V-260Q-900-420-420-430-60-430 40-250q40 90-40 130-70 20-90-50-70 50-40 210t130 280V900z" fill="#17739e"/><path d="M-5000-200Q-900-350-440-350-160-340-120-210q-90 100-60 260t150 270V900H-5000z" fill="#0f5a80"/><path d="M-5000-260Q-900-420-420-430-60-430 40-250q40 90-40 130-70 20-90-50" stroke="#eaf8fd" stroke-width="30" fill="none" stroke-linecap="round"/><circle cx="64" cy="-120" r="16" fill="#eaf8fd"/><circle cx="96" cy="-170" r="10" fill="#eaf8fd"/>',10);
 const poe=(id,o)=>Object.assign(at[id],{r:0,sx:1,sy:1,op:1},o),some=(...l)=>l.forEach(k=>at[k].op=0);
 const pula=(a,t,f,al)=>Math.abs(Math.sin(t*f+a))*al;
 function fala(id,txt,seg=1.3){const a=at[id],e=document.createElement('b');e.className='balao';e.textContent=txt;$('iFalas').append(e);e._a=a;e._ate=total+seg}
 const quatro=['leao','ovelha','elefante','cavalo'];
 const CENAS_=[
 {dura:3.6,cam:[[2350,250,.62],[720,560,1.35]],entra(){chove=0;escuro=0;some('onda','mar','gota','poca');poe('arca',{x:2450,y:735});poe('noe',{x:1960,y:735});poe('leao',{x:620,y:735});poe('ovelha',{x:800,y:745});poe('elefante',{x:430,y:725});poe('cavalo',{x:1000,y:728})},
  durante(k,t){at.noe.y=735-pula(0,t,9,16);quatro.forEach((q,n)=>at[q].sy=1+Math.sin(t*4+n)*.025);escuro=k*.35},marcas:[[.15,()=>{fala('noe','Vem chuva aí!',1.6);S_.bate()}],[.6,()=>S_.bate()],[2.5,()=>{fala('ovelha','Béé?',1);nota(420,360,.35,.2,'sawtooth')}]]},
 {dura:3,legenda:'Um pingo. Depois, outro…',cam:[[690,610,1.75],[640,590,2.3]],entra(){poe('gota',{x:620,y:200,op:0})},
  durante(k,t){escuro=.35+k*.35;if(t<1){at.gota.op=t>.35?1:0;at.gota.y=mix(150,560,((t-.35)/.65)**2)}else at.gota.op=0;const z=Math.max(0,1-Math.abs(t-1.1)*5);at.leao.sy=1-z*.16;at.leao.sx=1+z*.12;if(t>1.7)at.leao.r=Math.sin(t*18)*4;if(t>1.6)chove=(t-1.6)*.25},marcas:[[1,()=>S_.pingo()],[1.25,()=>fala('leao','Ué?!',1.3)],[1.9,()=>S_.pingo()],[2.2,()=>S_.pingo()],[2.5,()=>S_.pingo()]]},
 {dura:3.1,legenda:'Corre para a arca!',cam:[[600,470,1.02],[560,380,.8]],ritmo:k=>k>.12&&k<.62?.32:1,entra(){choque=1;S_.trovao();chove=.7;poe('onda',{x:-560,y:700})},
  durante(k,t,dt){escuro=.72;at.onda.x+=dt*520;quatro.forEach((q,n)=>{const s=Math.max(0,Math.sin(Math.min(1,k*1.5)*Math.PI));at[q].y=735-s*(120+n*22);at[q].r=[-10,14,-6,8][n]*s;at[q].sy=1+s*.16;at[q].sx=1-s*.08})},treme:k=>k<.12?14:0,marcas:[[.5,()=>S_.onda()],[.9,()=>fala('elefante','AAAH!',1.4)]]},
 {dura:4.4,cam:null,ritmo:()=>1,entra(){chove=1;S_.onda();poe('leao',{x:640});poe('elefante',{x:420});poe('ovelha',{x:840});poe('cavalo',{x:240});poe('poca',{x:1420,y:742});poe('onda',{x:110,y:700});poe('arca',{x:3000,y:735});poe('noe',{x:2560,y:735});at.leva=0},
  durante(k,t,dt){escuro=.72;const v={leao:470,elefante:455,cavalo:560};for(const q in v){at[q].x+=v[q]*dt;at[q].y=735-pula(v[q],t,13,34);at[q].r=Math.sin(t*13+v[q])*7}
   const o=at.ovelha,e=at.elefante;if(t<1.35){o.x+=430*dt;o.y=745-pula(1,t,15,34);o.r=Math.sin(t*15)*8}else if(o.x>e.x+40&&t<3.4){o.x+=Math.max(120,430-(t-1.35)*420)*dt;o.y=735-Math.max(0,Math.sin((t-1.35)*3.4))*60;o.r=(t-1.35)*600}else{o.x=mix(o.x,e.x,Math.min(1,dt*14));o.y=mix(o.y,e.y-168,Math.min(1,dt*14));o.r=Math.sin(t*10)*8}
   at.onda.x+=462*dt;at.noe.y=735-pula(0,t,12,26);camera([at.leao.x+130,540,1.0])},marcas:[[.2,()=>S_.pulo()],[.8,()=>S_.pulo()],[1.35,()=>{S_.tombo();fala('ovelha','Escorreguei!',1.1)}],[2.6,()=>{S_.pulo();fala('ovelha','Ufa!',1)}],[3.2,()=>fala('noe','Depressa!',1.2)]]},
 {dura:2.7,cam:[[3000,470,.95],[3000,520,1.9]],treme:k=>k>.75?8:0,entra(){choque=.6;S_.porta();poe('mar',{x:0,y:590});some('poca','noe');poe('onda',{x:2050,y:760});poe('leao',{x:2790,y:470});poe('elefante',{x:3190,y:470});poe('ovelha',{x:2925,y:330,sx:.8,sy:.8});poe('cavalo',{x:3310,y:500,sx:.85,sy:.85})},
  durante(k,t,dt){escuro=.6;const b=Math.sin(t*3.2)*16;at.arca.y=745+b;at.arca.r=Math.sin(t*2.4)*3;at.leao.y=478+b;at.elefante.y=478+b;at.ovelha.y=330+b;at.cavalo.y=505+b;at.mar.x=-t*60;at.onda.x+=dt*420*(t>1?2.1:.4);at.onda.y=760-Math.max(0,t-1)*140},marcas:[[.5,()=>fala('leao','Entramos!',1.1)],[1.2,()=>S_.onda()],[2.2,()=>{$('iAgua').classList.add('cobre');S_.trovao()}]]},
 {dura:3.4,nome:1,entra(){nome()},marcas:[[.5,()=>S_.bate()],[.75,()=>S_.bate()],[1,()=>S_.bate()],[1.4,()=>S_.certo()]]}];
 function nome(){$('iAgua').classList.add('cobre');$('iPula').textContent='Continuar';$('intro').classList.add('nome');$('iFalas').replaceChildren();$('iLeg').textContent='';let n=0;
  $('iTit').innerHTML=['Rumo à','Arca'].map(l=>`<span>${[...l].map(c=>c===' '?'&nbsp;':`<i style="animation-delay:${(n++*.055).toFixed(3)}s">${c}</i>`).join('')}</span>`).join('')+`<svg viewBox="0 -30 420 290" aria-hidden="true">${us('b0',34,44,84)+us('b3',300,42,88)+us('arca',0,0,420,260)+us('b2',122,-4,64)+us('b1',226,-6,58)}</svg>`}
 function camera([x,y,z]){const vis=Math.min(1600,900*innerWidth/innerHeight),f=z*Math.min(1,Math.max(.5,vis/1250));
  mundo.setAttribute('transform',`translate(800 ${450+Math.sin(total*47)*tr}) scale(${f}) translate(${-x} ${-y})`)}
 let tr=0;
 function desenha(){for(const k in at){const a=at[k];if(!a.g)continue;a.g.style.display=a.op?'':'none';a.g.setAttribute('transform',`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${a.r.toFixed(1)} 0 ${k==='ovelha'||k==='leao'?-60:0}) scale(${a.sx} ${a.sy})`)}
  $('iNoite').style.opacity=escuro;$('iRaio').style.opacity=choque;choque=Math.max(0,choque-.045);
  const w=cv.width,h=cv.height;cx.clearRect(0,0,w,h);if(chove>.01){cx.strokeStyle='#d6eefaaa';cx.lineWidth=Math.max(1.5,h/420);cx.beginPath();const n=170*chove|0;for(let j=0;j<n;j++){const x=(j*97.3+total*-160)%(w+80),X=x<0?x+w+80:x,y=(j*53.7*3+total*h*1.7*(1+j%3*.2))%(h+60)-30;cx.moveTo(X,y);cx.lineTo(X-h*.012,y+h*.05)}cx.stroke()}
  for(const e of[...$('iFalas').children]){if(total>e._ate){e.remove();continue}const b=e._a.g.getBoundingClientRect();e.style.left=Math.max(70,Math.min(innerWidth-70,b.left+b.width/2))+'px';e.style.top=Math.max(innerHeight*.17,b.top-8)+'px'}}
 function entra(n){i=n;t=0;feitas=0;const c=CENAS_[n];if(!c)return acaba();$('iLeg').textContent=c.legenda||'';c.entra?.()}
 function quadro(g){if(!ativo)return;const dt=Math.min(.05,(g-ant)/1000);ant=g;const c=CENAS_[i];t+=dt;const k=Math.min(1,t/c.dura),r=c.ritmo?c.ritmo(k):1;total+=dt*r;
  while(c.marcas&&feitas<c.marcas.length&&c.marcas[feitas][0]<=t)c.marcas[feitas++][1]();
  tr=c.treme?c.treme(k):0;if(c.cam)camera(c.cam[0].map((v,j)=>mix(v,c.cam[1][j],suave(k))));
  if(!c.nome){c.durante?.(k,t,dt*r);desenha()}
  if(t>=c.dura)entra(i+1);if(ativo)raf=requestAnimationFrame(quadro)}
 function acaba(){if(!ativo)return;ativo=false;cancelAnimationFrame(raf);grava('intro',1);$('iFalas').replaceChildren();$('intro').classList.add('sai');noFilme=false;setTimeout(()=>{$('intro').hidden=true;$('iTit').replaceChildren()},calmo?0:900);$('comeca').focus({preventScroll:true})}
 return{get ativo(){return ativo},get cena(){return i},
  comeca(tudo){const e=$('intro');e.hidden=false;e.className='';$('iAgua').className='';$('iTit').replaceChildren();$('iPula').textContent='Pular intro';$('iPula').hidden=false;$('iCapa').hidden=true;noFilme=true;ativo=true;total=0;
   const m=innerHeight>900?.6:1;cv.width=innerWidth*m;cv.height=innerHeight*m;ant=performance.now();entra(tudo&&!calmo?0:5);$('iPula').focus({preventScroll:true});raf=requestAnimationFrame(quadro)},
  pula(){if(!ativo)return;if(i<5)entra(5);else acaba()},
  capa(){$('intro').hidden=false;$('iCapa').hidden=false;$('iPula').hidden=true;$('iAgua').className='cobre';$('iComeca').focus({preventScroll:true})},
  fora(){$('intro').hidden=true;noFilme=false}}})();

/* ===== BOTÕES ===== */
function ajuste(){$('ajuste').innerHTML=J?'<h3>Corrigir pontos</h3>'+J.times.map((t,i)=>`<div class="pts">${bicho(t.b)}<span>${esc(t.n)}</span><button type="button" data-p="${i}" data-d="-10" aria-label="Tirar 10 de ${esc(t.n)}">−10</button><output>${t.p}</output><button type="button" data-p="${i}" data-d="10" aria-label="Dar 10 a ${esc(t.n)}">+10</button></div>`).join(''):'';
 $('encerra').hidden=!J||!!Q?.final;$('ajudar').hidden=movel;$('ajudar').textContent=ajuda?'Desligar ajuda na tela':'Ligar ajuda na tela'}
const mostra=i=>{if(i==='pausa')ajuste();if(i==='som')pintaSom();if(i==='dTempo')pintaTempos();if(!$(i).open)$(i).showModal()};
function pintaTema(){for(const b of document.querySelectorAll('.tema'))b.textContent=raiz.dataset.tema==='escuro'?'Modo claro':'Modo escuro'}
document.addEventListener('click',ev=>{ligaSom();const b=ev.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.abre)mostra(d.abre);
 else if('fecha'in d)b.closest('dialog').close();
 else if(b.classList.contains('tema')){raiz.dataset.tema=raiz.dataset.tema==='escuro'?'claro':'escuro';try{localStorage.setItem('rumo-a-arca-tema',raiz.dataset.tema)}catch{}pintaTema()}
 else if(b.classList.contains('cheia')){try{(document.fullscreenElement?document.exitFullscreen():raiz.requestFullscreen())?.catch?.(()=>{})}catch{}}
 else if(d.k){cfg[d.k]=+d.v;grava('cfg2',cfg);S_.tique();menu();document.querySelector(`[data-k="${d.k}"][data-v="${d.v}"]`).focus()}
 else if(d.troca){const i=+d.troca,novoB=(cfg.eq[i].b+1)%4,j=cfg.eq.findIndex(e=>e.b===novoB);[cfg.eq[i].b,cfg.eq[j].b]=[cfg.eq[j].b,cfg.eq[i].b];grava('cfg2',cfg);S_.pulo();menu();document.querySelector(`[data-troca="${i}"]`).focus()}
 else if(d.tp){const i=TEMPOS.indexOf(cfg.t[d.tp]);cfg.t[d.tp]=TEMPOS[Math.max(0,Math.min(TEMPOS.length-1,(i<0?4:i)+ +d.d))];grava('cfg2',cfg);S_.tique();pintaTempos();document.querySelector(`[data-tp="${d.tp}"][data-d="${d.d}"]`).focus()}
 else if(d.p){J.times[d.p].p+=+d.d;guarda();ajuste();if(tela==='painel')pista();document.querySelector(`[data-p="${d.p}"][data-d="${d.d}"]`).focus()}
 else if(d.c)abre(+d.c,+d.r);
 else if(d.o)escolhe(+d.o);
 else if(d.a)acao(d.a);
 else if(d.t)marca(+d.t);
 else if(d.q)mudaSom({[CH[d.q]]:!sons[CH[d.q]]})});
$('comeca').onclick=()=>{antes=[];novo();S_.abre()};
$('continua').onclick=()=>{const g=le('jogo2',null);if(g)retoma(g)};
$('denovo').onclick=menu;
$('iComeca').onclick=()=>{ligaSom();Intro.comeca(!le('intro',0))};
$('iPula').onclick=()=>Intro.pula();
$('verIntro').onclick=()=>Intro.comeca(true);
$('auto').onclick=()=>{cfg.auto=!cfg.auto;grava('cfg2',cfg);pintaTempos()};
$('dTempo').addEventListener('close',()=>{if(tela==='menu')menu()});
$('sair').onclick=()=>{$('pausa').close();guarda();menu()};
$('encerra').onclick=()=>{$('pausa').close();abreFinal()};
$('ajudar').onclick=()=>{ajuda=!ajuda;grava('ajuda',ajuda);ajuste();pintaAjuda()};
$('dois').onclick=()=>{const l=!(sons.comEfeitos||sons.comMusica);mudaSom({comEfeitos:l,comMusica:l})};
$('nomes').oninput=e=>{cfg.eq[+e.target.id.slice(4)].n=e.target.value;grava('cfg2',cfg)};
for(const i of document.querySelectorAll('#som input')){i.oninput=()=>mudaSom({[i.dataset.q]:+i.value,[CH[i.dataset.q]]:true});if(i.dataset.q==='efeitos')i.onchange=()=>S_.certo()}
function retoma(g){J=g.J;Q=g.Q;if(Q){Q.corre=0;vai('carta');carta()}else painel()}
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase();
 if(Intro.ativo){if(e.repeat||k==='tab'||e.ctrlKey||e.metaKey||e.altKey)return;e.preventDefault();ligaSom();return Intro.pula()}
 if(!$('intro').hidden||e.target.matches('input')||e.ctrlKey||e.metaKey||e.altKey)return;const dl=[...document.querySelectorAll('dialog[open]')].pop();
 if(k.startsWith('arrow')){const v={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[k],cx=r=>[r.left+r.width/2,r.top+r.height/2],at=document.activeElement,c0=at&&at!==document.body?cx(at.getBoundingClientRect()):[0,0];let m=null,mm=1e9;
  for(const b of(dl||$(tela)).querySelectorAll('button:enabled,a,input')){if(b===at||!b.offsetParent)continue;const c=cx(b.getBoundingClientRect()),dx=c[0]-c0[0],dy=c[1]-c0[1],f=dx*v[0]+dy*v[1],l=Math.abs(dx*v[1])+Math.abs(dy*v[0]);if(f>4&&f+l*2.5<mm){mm=f+l*2.5;m=b}}
  if(m){e.preventDefault();m.focus()}return}
 if(dl||e.repeat)return;
 if(k==='escape'&&(tela==='painel'||tela==='carta')){e.preventDefault();return mostra('pausa')}
 if(tela!=='carta')return;ligaSom();const p=perg(),n=+k;
 if(!Q.fim){if(p.o&&n>=1&&n<=p.o.length)return escolhe(Q.ord[n-1]);const pode=!(Q.c===2&&Q.ver<2);if(k==='t'&&pode)acao('tempo');if(k==='r'&&pode)acao('resposta');if(k==='d')acao('dica')}
 else if(n>=1&&(todos()||!p.o))marca(n-1)});

$('ceuNoite').innerHTML=Array.from({length:70},(_,i)=>`<circle cx="${Math.random()*1600|0}" cy="${Math.random()*560|0}" r="${1+i%3}"/>`).join('');
pintaTema();
const hot=window.claude?.hot;hot?.snapshot?.(()=>({v:2,cfg,J,Q,tela}));
const inicio=d=>{if(d?.v===2&&d.cfg)cfg=d.cfg;if(d?.v===2&&d.J&&d.tela!=='menu'){Intro.fora();J=d.J;if(d.tela==='fim')fim();else retoma(d)}else{menu();Intro.capa()}};
hot?.ready?hot.ready(inicio):inicio(hot?.data);
}
