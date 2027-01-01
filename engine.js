'use strict';
/* ---------- music data ---------- */
const NOTE=['Νη','Πα','Βου','Γα','Δι','Κε','Ζω'],LK=['L_ni','L_pa','L_vou','L_ga','L_di','L_ke','L_zo'];
const mod=(a,n)=>((a%n)+n)%n;
const noteName=p=>{const n=NOTE[mod(p,7)];return p<0?n.toLowerCase():p>=6?n+'΄':n};
// how many steps every quantity sign moves; compound signs have one number per note
const STEPS={ison:[0],oligon:[1],petasti:[1],kentimata:[1],apostrofos:[-1],yporroi:[-1,-1],elafron:[-2],chamili:[-4],
oligonIson:[0],petastiIson:[0],oligonKentimata:[1,1],oligonKentimataAbove:[1,1],oligonKentimataBelow:[1,1],
oligonKentimaBelow:[2],oligonKentimaMiddle:[2],petastiOligon:[2],oligonKentimaAbove:[3],petastiKentima:[3],oligonYpsiliRight:[4],petastiYpsiliRight:[4],oligonYpsiliLeft:[5],petastiYpsiliLeft:[5],
oligonKentimaYpsiliRight:[6],petastiKentimaYpsiliRight:[6],oligonKentimaYpsiliMiddle:[7],petastiKentimaYpsiliMiddle:[7],oligonDoubleYpsili:[8],petastiDoubleYpsili:[8],oligonKentimataDoubleYpsili:[9],petastiKentimataDoubleYpsili:[9],oligonKentimaDoubleYpsiliLeft:[10],petastiKentimaDoubleYpsiliLeft:[10],
oligonKentimaMiddleKentimata:[2,1],oligonYpsiliRightKentimata:[4,1],oligonYpsiliLeftKentimata:[5,1],oligonYpsiliLeftKentimataKentima:[6,1],
oligonApostrofos:[-1],petastiApostrofos:[-1],runningElafron:[-1,-1],oligonRunningElafron:[-1,-1],petastiRunningElafron:[-1,-1],oligonYporroi:[-1,-1],petastiYporroi:[-1,-1],
oligonElafron:[-2],petastiElafron:[-2],elafronApostrofos:[-3],oligonElafronApostrofos:[-3],petastiElafronApostrofos:[-3],oligonChamili:[-4],petastiChamili:[-4],chamiliApostrofos:[-5],chamiliElafron:[-6],chamiliElafronApostrofos:[-7],doubleChamili:[-8],doubleChamiliApostrofos:[-9],doubleChamiliElafron:[-10],
oligonIsonKentimata:[0,1],isonApostrofos:[0,-1],oligonApostrofosKentimata:[-1,1],oligonYporroiKentimata:[-1,-1,1],oligonRunningElafronKentimata:[-1,-1,1],oligonElafronKentimata:[-2,1],oligonElafronApostrofosKentimata:[-3,1],oligonChamiliKentimata:[-4,1],
mix5:[-5,1],mix6:[-6,1],mix7:[-7,1],mix8:[-8,1],mix9:[-9,1],mix10:[-10,1]};
const MODES={
m1:{n:'Πρώτος, Πα',p:1,g:'dia'},m1f:{n:'Πρώτος, Πα με φθορά',p:1,g:'dia'},m1k:{n:'Πρώτος, Κε',p:5,g:'dia'},m1kk:{n:'Πρώτος, Κε με φθορά του Κε',p:5,g:'dia'},m1kf:{n:'Πρώτος, Κε με φθορά του Πα',p:5,g:'dia',s:-4},m1kc:{n:'Πρώτος, Κε, μαλακός χρωματικός',p:5,g:'soft',r:5},m1t:{n:'Πρώτος, τετράφωνος, Κε',p:5,g:'dia',s:-4},m1s:{n:'Πρώτος, δίφωνος, Γα',p:3,g:'enhd'},
m2:{n:'Δεύτερος, Δι',p:4,g:'soft',r:4},m2v:{n:'Δεύτερος, Βου',p:2,g:'soft',r:4},m2vh:{n:'Δεύτερος, Βου, σκληρός χρωματικός',p:2,g:'hard',r:2},m2p:{n:'Δεύτερος, Πα',p:1,g:'hard',r:1},m2m:{n:'Δεύτερος, με τη μαρτυρία του Βου',p:2,g:'hard',r:2},
m3:{n:'Τρίτος, Γα',p:3,g:'enhd'},m3n:{n:'Τρίτος, Γα, παλαιό σημάδι',p:3,g:'enhd'},m3g:{n:'Τρίτος, Γα, με γράμμα',p:3,g:'enhd'},m3p:{n:'Τρίτος, από τον Γα στον Πα',p:1,g:'enhd'},m3f:{n:'Τρίτος, Γα με φθορά του Νη',p:3,g:'dia',s:-3},
m4:{n:'Τέταρτος, Βου',p:2,g:'dia'},m4v:{n:'Τέταρτος, δύο κάτω, Βου',p:2,g:'dia'},m4vm:{n:'Τέταρτος, δύο κάτω, Βου, μαλακός χρωματικός',p:2,g:'soft',r:2},m4pa:{n:'Τέταρτος, Πα',p:1,g:'dia'},m4pf:{n:'Τέταρτος, Πα με φθορά',p:1,g:'dia'},m4p:{n:'Τέταρτος, Δι',p:4,g:'dia'},m4df:{n:'Τέταρτος, Δι με φθορά',p:4,g:'dia'},m4pm:{n:'Τέταρτος, Δι, μαλακός χρωματικός',p:4,g:'soft',r:4},m4n:{n:'Τέταρτος, Δι, νενανώ',p:4,g:'hard',r:1},m4k:{n:'Τέταρτος, Δι, κλιτόν',p:4,g:'dia',c:'chroaKliton',cp:4},leg:{n:'Λέγετος, Βου',p:2,g:'dia'},legc:{n:'Λέγετος, Βου, μαλακός χρωματικός',p:2,g:'soft',r:2},
p1:{n:'Πλ. του πρώτου, Πα',p:1,g:'dia'},p1k:{n:'Πλ. του πρώτου, Κε',p:5,g:'dia'},p1kf:{n:'Πλ. του πρώτου, Κε με φθορά του Πα',p:5,g:'dia',s:-4},p1t:{n:'Πλ. του πρώτου, από τον Πα στον Κε',p:5,g:'dia',s:-4},p1ky:{n:'Πλ. του πρώτου, Κε με υψηλή',p:5,g:'dia'},p1pk:{n:'Πλ. του πρώτου, Πα και Κε με υψηλή',p:5,g:'dia'},p1z:{n:'Πλ. του πρώτου, πεντάφωνος, Ζω',p:6,g:'enh',r:6},
p2:{n:'Πλ. του δευτέρου, Πα',p:1,g:'hard',r:1},p2x:{n:'Πλ. του δευτέρου, νενανώ, τρεις πάνω',p:4,g:'hard',r:1},p2n:{n:'Πλ. του δευτέρου, Δι, νενανώ',p:4,g:'hard',r:1},p2v:{n:'Πλ. του δευτέρου, Βου',p:2,g:'soft',r:4},p2vd:{n:'Πλ. του δευτέρου, από τον Βου δύο πάνω',p:4,g:'soft',r:4},p2d:{n:'Πλ. του δευτέρου, Δι',p:4,g:'soft',r:4},p2dt:{n:'Πλ. του δευτέρου, τρεις πάνω, Δι',p:4,g:'soft',r:4},p2dh:{n:'Πλ. του δευτέρου, Δι, σκληρός χρωματικός',p:4,g:'hard',r:4},p2k:{n:'Πλ. του δευτέρου, Κε',p:5,g:'hard',r:5},p2ks:{n:'Πλ. του δευτέρου, Κε, μαλακός χρωματικός',p:5,g:'soft',r:5},p2pg:{n:'Πλ. του δευτέρου, από τον Πα δύο πάνω',p:3,g:'soft',r:1},p2ni:{n:'Πλ. του δευτέρου, Νη',p:0,g:'hard',r:0},p2no:{n:'Πλ. του δευτέρου, άνω Νη',p:7,g:'hard',r:7},
vg:{n:'Βαρύς, Γα',p:3,g:'enhd'},vge:{n:'Βαρύς, Γα με φθορά',p:3,g:'enhd'},vz:{n:'Βαρύς, Ζω',p:-1,g:'dia'},vze:{n:'Βαρύς, Ζω, εναρμόνιος',p:-1,g:'enh',r:-1},vp:{n:'Βαρύς, Πα',p:1,g:'dia'},v7e:{n:'Βαρύς, επτάφωνος, εναρμόνιος',p:6,g:'enh',r:6},v7d:{n:'Βαρύς, επτάφωνος, διατονικός',p:6,g:'dia'},v7m:{n:'Βαρύς, επτάφωνος, με τη μαρτυρία του Ζω',p:6,g:'dia'},v4m:{n:'Βαρύς, τετράφωνος, Γα',p:3,g:'dia'},v5m:{n:'Βαρύς, πεντάφωνος, Δι',p:4,g:'dia'},
p4:{n:'Πλ. του τετάρτου, Νη',p:0,g:'dia'},p4f:{n:'Πλ. του τετάρτου, Νη με φθορά',p:0,g:'dia'},p4n:{n:'Πλ. του τετάρτου, άνω Νη',p:7,g:'dia'},p4o:{n:'Πλ. του τετάρτου, επτάφωνος',p:7,g:'dia'},p4on:{n:'Πλ. του τετάρτου, επτάφωνος, νενανώ',p:7,g:'hard',r:4},p4t:{n:'Πλ. του τετάρτου, Γα',p:3,g:'dia',s:-3},p4tf:{n:'Πλ. του τετάρτου, Γα με φθορά του Νη',p:3,g:'dia',s:-3},p4x:{n:'Πλ. του τετάρτου, τρίφωνος, Γα',p:3,g:'dia',s:-3},p4c:{n:'Πλ. του τετάρτου, Νη, μαλακός χρωματικός',p:0,g:'soft',r:0},p4h:{n:'Πλ. του τετάρτου, Νη, σκληρός χρωματικός',p:0,g:'hard',r:0}};
const MODEG=[['Πρώτος','m1'],['Δεύτερος','m2'],['Τρίτος','m3'],['Τέταρτος','m4'],['Λέγετος','leg'],['Πλάγιος του πρώτου','p1'],['Πλάγιος του δευτέρου','p2'],['Βαρύς','v'],['Πλάγιος του τετάρτου','p4']];
/** mode of a score; without an opening martyria only the first note counts */
const modeOf=doc=>MODES[doc.mode]?(Number.isFinite(doc.p0)?{...MODES[doc.mode],p:doc.p0}:MODES[doc.mode]):{n:'Χωρίς αρκτική μαρτυρία',p:doc.p0||0,g:'dia'};
const TEMPI={t1:'Βραδεία',t2:'Μέση',t3:'Μέτρια',t4:'Ταχεία',t5:'Χύμα',t6:'Αργόν και γοργόν',t7:'Χύμα παρεστιγμένο'};
const DIA=['D','A','Z','D','A','L','N','DD','AD','L','N','A','L','N','DD'];   // from low Δι to high Δι
const FTH={fthoraDiatonicNiLow:0,fthoraDiatonicPa:1,fthoraDiatonicVou:2,fthoraDiatonicGa:3,fthoraDiatonicDi:4,fthoraDiatonicKe:5,fthoraDiatonicZo:6,fthoraDiatonicNiHigh:7};
function signAt(p,st){
  if(st.g==='soft')return mod(p-st.r,2)?'SK':'SD';
  if(st.g==='hard')return mod(p-st.r,2)?'HD':'HP';
  if(st.g==='enh')return ['N',p>3?'DD':'D',p>3?'AD':'A'][mod(p-st.r,3)];
  let v=p+(st.s||0);
  if(st.g==='enhd'){const m=mod(v,7);if(m===2||m===6)return'N';if(m===0)return'D'}
  while(v<-3)v+=7;while(v>11)v-=7;return DIA[v+3]}
function afterFthora(f,p,st){
  if(f in FTH){const s=FTH[f]-p;return{g:'dia',s:mod(s,7)?s:0}}
  switch(f){case'fthoraSoftChromaticDi':return{g:'soft',r:p};case'fthoraSoftChromaticKe':return{g:'soft',r:p-1};
    case'fthoraHardChromaticPa':return{g:'hard',r:p};case'fthoraHardChromaticDi':return{g:'hard',r:p-3};case'fthoraEnharmonic':return{g:'enh',r:p};case'chroaZygos':case'chroaKliton':case'chroaSpathi':return{...st,c:f,cp:p}}
  return st}
/** a text or a new paragraph may say from which note the melody starts again (p0), and in the scale of which mode (md); an opening martyria always does */
const scaleOf=q=>q.c?{g:q.g,r:q.r,s:q.s,c:q.c,cp:q.cp}:{g:q.g,r:q.r,s:q.s},fresh=e=>(e.k==='tx'||e.k==='br')&&Number.isFinite(e.p0),start=(e,st)=>{const q=MODES[e.k==='am'?e.id:e.md];return[Number.isFinite(e.p0)?e.p0:q.p,q?scaleOf(q):st]};
/** the note after every item, and the genus that holds there */
function walk(doc){const m=modeOf(doc);let p=m.p,st=scaleOf(m);return doc.items.map(e=>{if(e.k==='n'){for(const d of STEPS[e.g]||[])p+=d;if(e.f)st=afterFthora(e.f,/unningElafron$/.test(e.g)?p+1:e.fp==='d'&&/Kentimata$/.test(e.g)?p-1:p,st)}else if(e.k==='am'||fresh(e)){[p,st]=start(e,st)}else if(e.k==='m'&&e.f)st=afterFthora(e.f,e.p??p,st);return{p,st}})}

/* ---------- sounding: intervals in moria (Επιτροπή 1881) and the length of every note in beats ---------- */
const IVAL={dia:[12,10,8,12,12,10,8],enhd:[12,12,6,12,12,6,12],soft:[8,14,8,8,14,8,12],hard:[6,20,4,12,6,20,4],enh:[12,12,6]},
CHROA={chroaZygos:{'-1':4,'-2':16,'-3':4,'-4':18},chroaKliton:{'-1':4,'-2':12,'-3':14},chroaSpathi:{'-2':20,'-1':4,'0':4,'1':14}};
/** from p to the note above it */
const stepUp=(p,st)=>{const c=st.c&&CHROA[st.c][p-st.cp];if(c)return c;const T=IVAL[st.g]||IVAL.dia;return T[mod(st.g==='dia'?p+(st.s||0):st.g==='enhd'?p:p-st.r,T.length)]};
const dist=(a,b,st)=>{let s=0;for(let q=a;q<b;q++)s+=stepUp(q,st);for(let q=b;q<a;q++)s-=stepUp(q,st);return s};
// how a beat is shared: the note before, the note with the sign, the ones after it
const SHARE={gorgonAbove:[1/2,1/2],gorgonDottedLeft:[2/3,1/3],gorgonDottedRight:[1/3,2/3],digorgon:[1/3,1/3,1/3],digorgonDotted:[1/2,1/4,1/4],digorgonDotted1:[1/4,1/2,1/4],digorgonDottedRight:[1/4,1/4,1/2],trigorgon:[1/4,1/4,1/4,1/4],trigorgonDottedLeft:[.4,.2,.2,.2],trigorgonDotted1:[.2,.4,.2,.2],trigorgonDotted2:[.2,.2,.4,.2],trigorgonDottedRight:[.2,.2,.2,.4]},HOLD={argon:1,imidiargon:2,diargon:3},DOTS={apli:1,dipli:2,tripli:3,tetrapli:4};
/** φερόμενοι φθόγγοι of the diatonic genus. They are not struck flat: they are carried, like a string that is bent and let slide.
 *  Ζω: turning down it leaves from Νη΄ (or from its natural place, when it was reached from below) and converges to its ύφεση.
 *  Βου: only on the way from Γα to Πα, and more softly. Between two higher notes both stay high.
 *  `g0` is where the note begins, `m` where it settles */
function carry(out,base){const N=out.filter(e=>!e.rest);for(let i=0;i<N.length;i++){const d=N[i].dg;if(d!==6&&d!==2)continue;const p=N[i].p;let j=i;while(j+1<N.length&&N[j+1].p===p)j++;
    const nx=N[j+1],pv=N[i-1],above=!!pv&&pv.p>p,go=!!nx&&nx.p<p&&d!==base;let k=j+1,back=false;
    if(go&&above){while(k<N.length&&N[k].p===p-1)k++;if(N[k]?.p===p){while(k<N.length&&N[k].p===p)k++;back=N[k]?.p>p}else back=N[k]?.p>p}
    if(go&&!back&&(d===6||above)){const down=d===6?4:3,m0=N[i].m-(N[i].alt||0);if((N[i].alt||0)<=0){for(let k=i;k<=j;k++)N[k].m=Math.min(N[k].m,m0-down);const top=pv?.p===p+1?pv.m:m0+4;N[i].g0=above?(d===6?top:m0+(top-m0)*.45):N[i].alt?undefined:m0}}
    i=j}}
/** the soft chromatic genus: Βου, Πα and back to Βου, without touching Νη. Πα is no step of its own there: Βου leans down and comes back, so Πα stays near, with a sharp */
function lean(out){const N=out.filter(e=>!e.rest);for(let i=1;i<N.length;i++){if(!N[i].sg)continue;const p=N[i].p;let j=i;while(j+1<N.length&&N[j+1].p===p)j++;
    if(N[i-1].p===p+1&&N[j+1]?.p===p+1&&!N.slice(i,j+1).some(e=>e.alt||!e.sg)){for(let k=i;k<=j;k++)N[k].m+=6;N[i].g0=N[i-1].m}i=j}}
/** the way of a carried note: `early` takes most of the road at once and then leans slowly on its place; the other holds at first and slides faster towards the end */
const arc=(u,early)=>early?Math.log10(1+9*u):(10**u-1)/9;
/** every sounding note: item, step, height in moria over the middle Νη, beats, and the ison under it */
function timeline(doc){const m=modeOf(doc),out=[],W=walk(doc),HALF=SHARE.gorgonAbove;let p=m.p,st=scaleOf(m),M=dist(0,p,{g:'dia'}),q=[];
  const push=(ev,F,ext)=>{const pv=out[out.length-1];if(F&&pv){pv.dur=Math.max(.05,pv.dur-(1-F[0]));ev.dur=F[1]+ext;q=F.slice(2)}else ev.dur=(q.length?q.shift():1)+ext;out.push(ev)};
  doc.items.forEach((e,i)=>{
    if(e.k==='am'||fresh(e)){[p,st]=start(e,st);M=dist(0,p,{g:'dia'});q=[];return}
    if(e.k==='rest'){const pv=out[out.length-1];if(e.id==='breath'||e.id==='stavros'){if(pv)pv.br=1}else{q=[];let d=+e.id.slice(-1)||1;if(SHARE[e.o]&&pv){pv.dur=Math.max(.05,pv.dur-(1-SHARE[e.o][0]));d+=SHARE[e.o][1]-1}out.push({i,j:0,p,m:M,rest:1,dur:d})}return}
    if(e.k==='m'){if(e.f)st=W[i].st;return}if(e.k!=='n')return;
    const S=STEPS[e.g],L=S.length-1,two=/^oligon.+Kentimata$/.test(e.g),run=/unningElafron/.test(e.g),F=S.map(()=>null),hold=HOLD[e.o]||0,sh=SHARE[e.o];
    if(run)F[0]=HALF;if(hold&&L)F[0]=HALF;if(sh)F[e.o2?0:two||e.g==='oligonKentimata'||e.g==='oligonKentimataAbove'?L:0]=sh;if(e.o2&&SHARE[e.o2])F[L]=SHARE[e.o2];
    const hd=held(doc.items,i),own=e.a?(/^diesis/.test(e.a)?1:-1)*(+e.a.slice(-1)||6):0,ext=(e.t?1:0)+(DOTS[e.d]||0)+hold+(e.s==='koronis'?1:0);
    S.forEach((d,j)=>{M+=dist(p,p+d,st);p+=d;let alt=j===L?own:0;if(!alt&&!d){for(let k=out.length-1;k>=0;k--)if(!out[k].rest){if(out[k].p===p)alt=out[k].alt||0;break}}   // a sign holds while the note is repeated
      push({i,j,p,alt,tie:j>0||hd,dg:st.g==='dia'&&!st.c?mod(p+(st.s||0),7)===6&&p+(st.s||0)<0?-1:mod(p+(st.s||0),7):-1,sg:st.g==='soft'&&!st.c&&mod(p-st.r,7)===4?1:0,m:M+alt,br:j===L&&e.s==='stavros'?1:0},F[j],j===L?ext:0)});
    if(e.f){const at=/unningElafron$/.test(e.g)?p+1:e.fp==='d'&&/Kentimata$/.test(e.g)?p-1:p;st=afterFthora(e.f,at,st)}
    const is=isonAt(doc,i,W);for(let k=out.length-1;k>=0&&out[k].i===i;k--)out[k].iso=is.follow?null:is.notes.map(n=>M+dist(p,n,st))});
  if(doc.set?.zo??1){carry(out,mod(m.p,7));lean(out)}let t=0;for(const e of out){e.at=t;t+=e.dur}return out}
/** beats between the barlines around item i */
function measureAt(doc,i,TL=timeline(doc)){const I=doc.items,wall=e=>e.k==='bar'||e.k==='am'||e.k==='tx'||(e.k==='br'&&e.p);let a=i,b=i;while(a>0&&!wall(I[a-1]))a--;while(b<I.length-1&&!wall(I[b+1]))b++;
  // a barline over a sign cuts it after its first note
  const T=TL.filter(e=>e.i>=a&&e.i<=b),cut=T.map((e,j)=>I[e.i].bl&&T[j-1]?.i!==e.i?j+1:0).filter(Boolean),at=T.findLastIndex(e=>e.i===i),lo=Math.max(0,...cut.filter(c=>c<=at)),hi=Math.min(T.length,...cut.filter(c=>c>at));return Math.round(T.slice(lo,hi).reduce((s,e)=>s+e.dur,0)*100)/100}
/** a barline every n beats, from an item on; a note that sounds over the line keeps it away */
function autoBars(doc,from,n){const TL=timeline(doc),I=doc.items,cut=[];let t0=null,due=n,miss=0;for(const e of TL){if(e.i<from)continue;if(e.j)continue;
    const fresh=I.slice(cut.last??from,e.i).some(x=>x.k==='am'||x.k==='tx'||(x.k==='br'&&x.p));cut.last=e.i;if(t0==null||fresh){t0=e.at;due=n;continue}
    const t=e.at-t0;while(t>due+1e-6){due+=n;miss++}if(Math.abs(t-due)<1e-6){if(I[e.i-1]?.k!=='bar')cut.push(e.i);due+=n}}
  return{at:[...cut],miss}}

/* ---------- spelling hints, after the «106 κανόνες ορθογραφίας» ---------- */
const down=e=>e&&e.k==='n'&&STEPS[e.g][0]<0,one=e=>!e.t&&!e.d,isPet=e=>e.g.startsWith('petasti');
function hint(items,i){const e=items[i];if(!e||e.k!=='n')return'';
  const nx=[];for(let j=i+1;j<items.length&&nx.length<2;j++)if(items[j].k==='n')nx.push(items[j]);else if(items[j].k==='rest'||items[j].k==='am'||items[j].k==='tx'||items[j].p===1&&items[j].k==='br')break;
  const [a,b]=nx,twoDown=down(a)&&(STEPS[a.g].length>1||down(b));
  if(isPet(e)&&a&&!down(a))return'Μετά την πεταστή ακολουθεί κατιόν (κανόνας 1)';
  if(isPet(e)&&one(e)&&down(a)&&down(b)&&STEPS[a.g].length===1&&one(a)&&!a.o&&!a.v&&!b.o&&!b.v)return'Πριν από δύο κατιόντα μπαίνει συνήθως ψηφιστόν, όχι πεταστή (κανόνας 1)';
  if(e.x==='psifiston'&&a&&!twoDown)return'Μετά το ψηφιστόν ακολουθούν τουλάχιστον δύο κατιόντα (κανόνας 5)';
  let own=!!e.ly;if(own){const q=items.slice(0,i).reverse().find(z=>z.ly),h=q&&splitHeld(q.ly);if(h&&(plain(e.ly).startsWith(h.vow)))own=false}
  if(own&&(e.g==='kentimata'))return'Τα κεντήματα δεν έχουν δική τους συλλαβή, εκτός από τα κρατήματα (κανόνας 22)';
  if(own&&(e.g==='yporroi'))return'Η υπορροή δεν έχει δική της συλλαβή, εκτός από τα κρατήματα (κανόνας 100)';
  if(e.o&&/^(gorgon|digorgon|trigorgon)/.test(e.o)&&(isPet(e)||(e.x==='psifiston'&&!/Kentimata/.test(e.g))))return'Το γοργόν δεν γράφεται σε πεταστή ή σε ψηφιστόν (κανόνας 51)';
  if(e.x==='antikenoma'){const q=items.slice(0,i).reverse().find(z=>z.k==='n');if(q&&q.x==='antikenoma')return'Δύο συνεχόμενοι χαρακτήρες δεν έχουν αντικένωμα (κανόνας 8)'}
  return''}

/* ---------- ison (Ευθυμιάδης, κεφ. Κ΄): capitals for the middle octave, small letters for the low one, Μ (μαζί) = sing the melody ---------- */
const ISO_UP={'Ν':0,'Π':1,'Β':2,'Γ':3,'Δ':4,'Κ':5,'Ζ':6},ISO_LOW={'π':-6,'β':-5,'γ':-4,'δ':-3,'κ':-2,'ζ':-1};
const isoOK=v=>typeof v==='string'&&/^([ΝΠΒΓΔΚΖπβγδκζΜ])(\.[πβγδκζ])?$/.test(v);
/** the notes that the ison-holders sing at item i; without a mark they hold the base of the mode */
function isonAt(doc,i,st){let v='',m=modeOf(doc);for(let j=Math.min(i,doc.items.length-1);j>=0;j--){const e=doc.items[j];if(e.iso){v=e.iso;break}if(e.k==='am'){m=MODES[e.id];break}}
  const here=st[i]?.p??m.p,one=c=>c==='Μ'?here:ISO_UP[c]??ISO_LOW[c];
  return{mark:v,notes:v?v.split('.').map(one):[m.p],follow:v[0]==='Μ'}}
const GEN={dia:[0,12,22,30,42,54,64],soft:[0,8,22,30,42,50,64],hard:[8,12,18,38,42,54,60],enh:[0,12,24,30,42,54,60]};
const moria=(p,g)=>(GEN[g]||GEN[g==='enhd'?'enh':'dia'])[mod(p,7)]+72*Math.floor(p/7);

/* ---------- a held syllable goes on with its vowel, and its last consonant waits for the last sign: προς → προ ο ος ---------- */
function splitHeld(s){const L=[...s],P=L.map(plain),V=i=>'αεηιουω'.includes(P[i]);let i=0;while(i<L.length&&!V(i))i++;if(i>=L.length)return null;
  const mk=(k,re)=>re.test((L[k]||'').normalize('NFD')),pair=(P[i]||'')+(P[i+1]||''),bare=!mk(i+1,/\u0308/)&&!mk(i,/[\u0300\u0301\u0342\u0313\u0314]/);
  if(bare&&/^(αι|ει|οι|υι|ου)$/.test(pair))return{first:L.slice(0,i+2).join(''),vow:P[i]+P[i+1],coda:L.slice(i+2).join('')};
  if(bare&&/^(αυ|ευ|ηυ)$/.test(pair)){const m=L[i+1].normalize('NFD').slice(1);return{first:L.slice(0,i).join('')+(L[i]+m).normalize('NFC'),vow:P[i],coda:'υ'+L.slice(i+2).join('')}}
  return{first:L.slice(0,i+1).join(''),vow:P[i],coda:L.slice(i+1).join('')}}
/** does note i go on with the vowel of the syllable before it? «Θε ε», «ο ο», or a note without a syllable of its own */
function held(I,i){const e=I[i];if(!e||e.k!=='n')return false;let v=null;for(let j=i-1;j>=0;j--){const q=I[j];if(q.k==='am'||q.k==='tx'||(q.k==='br'&&q.p)||(q.k==='rest'&&q.id!=='breath'&&q.id!=='stavros'))return false;if(q.k==='n'&&q.ly){v=splitHeld(q.ly)?.vow;break}}
  if(!v)return false;if(!e.ly)return true;const t=plain(e.ly);return t.startsWith(v)&&!(/^(αι|ει|οι|υι|ου)/.test(t)&&v.length===1)}
/** what is printed under every item */
// no accents or breathings under the signs: the melody carries the stress. Only the diaeresis stays
const bareText=s=>s.normalize('NFD').replace(/[\u0300-\u0307\u0309-\u036f]/g,'').normalize('NFC');
function lyrics(doc){const o=heldLyrics(doc);return doc.set?.tones?o:o.map(bareText)}
function heldLyrics(doc){const I=doc.items,out=I.map(e=>e.ly||'');if((doc.set?.cont??1)===0)return out;
  for(let i=0;i<I.length;i++){if(!I[i].ly)continue;const h=splitHeld(I[i].ly);if(!h)continue;const run=[],ends=/[.,;·:!]\s*$/.test(I[i].ly);
    for(let j=i+1;j<I.length;j++){const e=I[j];if(e.k==='n'){if(e.ly)break;run.push(j)}else if(e.k==='am'||e.k==='tx'||(e.k==='br'&&e.p)||(e.k==='rest'&&e.id!=='breath'&&e.id!=='stavros')||(e.k==='m'&&ends))break}
    if(!run.length)continue;out[i]=h.first;run.forEach((j,n)=>out[j]=h.vow+(n===run.length-1?h.coda:''))}
  return out}

/* ---------- building one neume with everything on it ---------- */
const SB=10;let THICK=0;   // extra pen thickness, so that signs keep their distance
/** points along the outline of a sign, close to each other */
const _ol=new Map;function outline(d){let r=_ol.get(d);if(r)return r;r=[];let x=0,y=0;const re=/([Mlqcz])([^Mlqcz]*)/g;let m;while(m=re.exec(d)){const n=m[2].trim()?m[2].trim().split(/[ ,]+/).map(Number):[],k={M:2,l:2,q:4,c:6}[m[1]];if(!k)continue;for(let i=0;i<n.length;i+=k){if(m[1]==='M'){x=n[i];y=n[i+1];r.push([x,y]);continue}const P=[[0,0]];for(let j=0;j<k;j+=2)P.push([n[i+j],n[i+j+1]]);const N=Math.max(1,Math.ceil(Math.hypot(...P[P.length-1])/18));for(let t=1;t<=N;t++){let q=P;while(q.length>1)q=q.slice(1).map((b,h)=>[q[h][0]+(b[0]-q[h][0])*t/N,q[h][1]+(b[1]-q[h][1])*t/N]);r.push([x+q[0][0],y+q[0][1]])}x+=n[i+k-2];y+=n[i+k-1]}}_ol.set(d,r);return r}
class Sky{constructor(){this.t=new Map;this.b=new Map;this.x0=1e9;this.x1=-1e9}
  add(id,x,y){const g=NEUMES[id],o=Math.round(x/SB);g[4].forEach((t,i)=>{if(t==null)return;const k=o+i,b=g[5][i];this.t.set(k,Math.min(this.t.get(k)??1e9,t+y));this.b.set(k,Math.max(this.b.get(k)??-1e9,b+y))});this.x0=Math.min(this.x0,x);this.x1=Math.max(this.x1,x+g[0])}
  get top(){return Math.min(...this.t.values())}get bot(){return Math.max(...this.b.values())}
  /** y that puts sign id over (or under) what is there already, `gap` away */
  fit(id,x,up,gap=26){gap+=THICK;const g=NEUMES[id],o=Math.round(x/SB);let y=up?1e9:-1e9;
    g[4].forEach((t,i)=>{if(t==null)return;for(let d=-2;d<=2;d++){const k=o+i+d;if(up){const v=this.t.get(k);if(v!=null)y=Math.min(y,v-gap-g[5][i])}else{const v=this.b.get(k);if(v!=null)y=Math.max(y,v+gap-t)}}});
    return Math.abs(y)>1e8?(up?this.top-gap-g[2]:this.bot+gap-g[1]):y}}
// where the time signs sit on compound signs (part of the width)
const AX={oligonKentimaAbove:.2,petastiKentima:.2,oligonKentimaYpsiliRight:.2,oligonYpsiliRight:.42,oligonYpsiliLeft:.62,oligonKentimata:.36,oligonKentimaMiddle:.4,oligonIsonKentimata:.36,runningElafron:.68,oligonApostrofosKentimata:.28,oligonElafronKentimata:.34,oligonChamiliKentimata:.32};
const GX={oligonKentimaAbove:.78,oligonYpsiliRight:.4,oligonYpsiliLeft:.62,oligonIsonKentimata:.88,oligonApostrofosKentimata:.78,oligonElafronKentimata:.87,oligonElafronApostrofosKentimata:.87,oligonChamiliKentimata:.87,oligonYpsiliRightKentimata:.36,oligonYpsiliLeftKentimata:.62,oligonYporroiKentimata:.72,oligonKentimaMiddleKentimata:.42,runningElafron:.22,oligonRunningElafron:.12};
const SIMPLE=['ison','kentimata','oligon','apostrofos','elafron'];
const TWO=/^oligon.+Kentimata$/,LX=e=>/Chamili|Elafron/.test(e.g)&&!/Running/.test(e.g)?.32:/Kentima[A-Z]|Ypsili/.test(e.g)?.34:.24;
function gorgonUp(e,next){if(e.o2)return true;if(e.gp==='u')return true;if(e.gp==='d')return false;if(/^(digorgon|trigorgon)|rgon$/.test(e.o||'')&&!/^gorgon/.test(e.o))return true;
  if(!SIMPLE.includes(e.g)||e.x)return true;const n=next&&next.k==='n'?next:null;if(!n)return false;
  if(n.v||n.x==='antikenoma'||isPet(n))return true;
  return e.g==='apostrofos'&&(n.g==='apostrofos'||n.g==='runningElafron')}
function buildNeume(e,next){const parts=[],sky=new Sky,put=(id,x,y,r)=>{parts.push({id,x,y,r});sky.add(id,x,y)};
  const w=NEUMES[e.g][0];let main=0;put(e.g,0,0,'q');const wd=id=>NEUMES[id][0],c=w/2,at=(id,cx,up,r,gap)=>{const x=cx-wd(id)/2;put(id,x,sky.fit(id,x,up,gap),r)};
  if(e.d){const x=c-wd(e.d)/2;put(e.d,x,Math.max(sky.fit(e.d,x,false,30),NEUMES[e.g][2]+16-NEUMES[e.d][1]),'d')}
  if(e.x)at(e.x,c+(e.x==='psifiston'?20:e.x==='heteron'?70:0),false,'x',24);
  if(e.t){const pet=isPet(e),up=e.tp?e.tp==='u':!pet;at('klasmaAbove',w*(up?(AX[e.g]??.5):.5),up,'t',26)}
  const gu=e.o&&gorgonUp(e,next);
  if(e.o){const cx=w*(e.o2?LX(e):gu?(GX[e.g]??.5):.5)+30;at(e.o,cx,gu,'o',34);if(e.n3){const x=cx-wd(e.o)/2-wd('tri')-20,g=NEUMES[e.o],p=parts[parts.length-1];put('tri',x,p.y+(gu?g[1]+60:g[2])-(gu?NEUMES.tri[1]:NEUMES.tri[2]),'o')}}
  if(e.o2)at(e.o2,w*.82+30,true,'o',34);
  if(e.f)at(e.f,w*.5,e.fp!=='d','f',34);
  if(e.a)at(e.a,w*.5,e.ap!=='d','a',34);
  if(e.s)at(e.s,w*.5,true,'s',34);
  if(e.v){const vw=wd('vareia');put('vareia',-vw-26,0,'v')}
  // a barline over the sign: the measure turns between its two notes
  let barT=1e9,barX=0;if(e.bl){const g=NEUMES.barlineSingle,k=.62,p=parts.find(p=>p.id===e.o),top=(p?p.y+NEUMES[e.o][2]:sky.top)-20,x=(p?p.x:c)-g[0]*k-34;parts.push({id:'barlineSingle',x,y:top-g[2]*k,k,r:'b'});barT=top-(g[2]-g[1])*k;barX=x+g[0]*k}
  let nt=Math.min(sky.top,barT),lo=sky.bot;const im=e.mv?.i||[0,0];
  // over a tall sign, or over a stack of signs, the number of the measure and the ison stand beside the height where there is room, and not on top
  let ix=0,iy=nt-46,fx=0,fy=nt-46;const tall=/Ypsili/.test(e.g)||nt<-300||e.bl&&e.r;if(tall&&(e.iso||e.r)){const Q=[];for(const p of parts)for(const[a,b]of outline(NEUMES[p.id][3]))Q.push([a*(p.k||1)+p.x,b*(p.k||1)+p.y]);
    const beside=(t,from,left,hi=190)=>{const hw=Math.max(textW(t,235)/2+10,hi>190?78:0),x0=Math.min(hw-45,c),x1=Math.max(w-hw+30,c);for(let y=Math.min(from,-86);y>nt-41;y-=20){let b=null;for(let x=x0;x<=x1;x+=8)if((b==null||!left&&Math.abs(x-c)<Math.abs(b-c))&&!Q.some(([u,v])=>u>x-hw-24&&u<x+hw+24&&v>y-hi&&v<y+26))b=x;if(b!=null){for(let u=b-hw;u<=b+hw;u+=12)Q.push([u,y],[u,y-85],[u,y-165],[u,y-hi+25]);return[b-c,y]}}return null};
    if(e.r&&!e.bl){const q=beside(e.r,-60,true,e.ra?270:190);if(q)[fx,fy]=q}
    // a measure that begins inside the sign: its number goes after the barline, over the part that opens the measure
    if(e.r&&e.bl){const hw=Math.max(textW(e.r,235)/2+10,e.ra?78:0),x=barX+hw+22,t=Math.min(-60,...Q.filter(([u])=>u>x-hw-14&&u<x+hw+14).map(q=>q[1]));fx=x-c;fy=t-26;for(let u=x-hw;u<=x+hw;u+=12)Q.push([u,fy],[u,fy-85],[u,fy-165])}
    if(e.iso){const q=beside(e.iso,/Ypsili/.test(e.g)?NEUMES[e.g][1]+165:-60,false);if(q)[ix,iy]=q}}
  iy+=im[1];
  // signs moved by hand: only they move, everything around them stays
  if(e.mv)for(const p of parts){const m=e.mv[p.r];if(m){p.x+=m[0];p.y+=m[1];nt=Math.min(nt,p.y+NEUMES[p.id][1]);lo=Math.max(lo,p.y+NEUMES[p.id][2])}}
  return{parts,iso:e.iso?{s:e.iso,x:ix+im[0],y:iy,side:!!ix}:null,x0:sky.x0,x1:sky.x1,foot:e.r?{s:e.r,x:fx,y:fy,bow:e.ra}:null,top:Math.min(nt,e.iso?iy-170:nt,e.r?fy-(e.ra?244:170):nt),bot:lo,c:main+c}}
function buildMartyria(p,sg,f){const parts=[],sky=new Sky,put=(id,x,y)=>{parts.push({id,x,y,r:'m'});sky.add(id,x,y)};
  const L=LK[mod(p,7)],g=NEUMES[L],s=NEUMES['s'+sg],low=p<=-2;put(L,-g[0]/2,0);
  if(p>=6)put('prime',g[0]/2+18,g[1]-8-NEUMES.prime[1]);
  if(low)put('s'+sg,-s[0]/2,g[1]-22-s[2]);else put('s'+sg,-s[0]/2,g[2]+22-s[1]);
  const m=(sky.top+sky.bot)/2-10;if(f)put(f,-NEUMES[f][0]/2,sky.fit(f,-NEUMES[f][0]/2,true,24));for(const q of parts)q.y-=m;return{parts,x0:sky.x0,x1:sky.x1,top:sky.top-m,bot:sky.bot-m,c:0}}
function buildOther(id,o){const g=NEUMES[id],q=o&&NEUMES[o],parts=[{id,x:0,y:0,r:'z'}],b={parts,x0:0,x1:g[0],top:g[1],bot:g[2],c:g[0]/2};
  if(q){const y=g[1]-26-q[2];parts.push({id:o,x:g[0]/2-q[0]/2+20,y,r:'o'});b.top=y+q[1];b.x1=Math.max(b.x1,g[0]/2+q[0]/2+20)}return b}

function buildTempo(id){const g=NEUMES[id],k=1,y=-g[2]*k+40;return{parts:[{id,x:0,y,r:'z',k}],x0:0,x1:g[0]*k,top:y+g[1]*k,bot:y+g[2]*k,c:g[0]*k/2}}
/** lowest ink of a neume without the quality sign that ties it to the next; only over a..b when given */
const footOf=(b,a=-1e9,z=1e9)=>b.parts.reduce((m,p)=>{const g=NEUMES[p.id];return p.r==='x'&&(p.id==='heteron'||p.id==='omalon')||p.r==='v'||p.x>z||p.x+g[0]<a?m:Math.max(m,p.y+g[2])},-1e9);
/** the ομαλόν stands under the middle of its sign, or ahead, where two signs of one syllable meet */
const ahead=(I,i)=>{const e=I[i];if(e.x!=='omalon')return false;if(e.xp)return e.xp==='n';let j=i+1;while(j<I.length&&I[j].k!=='n'){if(I[j].k!=='m')return false;j++}return j===i+1&&held(I,j)};
/* ---------- page layout: everything in mm, the same for screen and PDF ---------- */
const PAPER={A4:[210,297,16],A5:[148,210,11]};
const DEF={size:100,lyr:100,gap:100,line:100,bold:0,slant:0,paper:'A4',cont:1,tones:0,hints:1,tit:100,inz:100,ft:'didot',fl:'didot',ini:'',orn:'',sg:'typo',pn:'',pn0:1,neat:0,zo:1,lb:0,li:0,ld:100,isz:100,isb:22,isd:100,msz:100,amz:100,ot:'',oe:'',otz:100,oz:100,oez:100,cd:'',tb:0,ti:0,hd:'',ch:'',cm:'',cf:'',ci:'',cx:'',co:'',ca:'',ct:'',cn:'',cz:'',np:0,nt:0,tp:0,pt:0,mt:0,fr:0};
/* hands: the same signs in another writing */
const HANDS={typo:{n:'Τυπογραφική'},'':{n:'Βασική',L:NEUMES},agio:{n:'Αγιορείτικη'},cheir:{n:'Χειρόγραφη'},lepti:{n:'Λεπτή'},kalami:{n:'Καλάμι'},palaia:{n:'Παλαιά έντυπα'},strongyli:{n:'Στρογγυλή'}};
function SIGNS(n,L){HANDS[n].L=L}
/* signs made out of the ones of each hand: rests of two and three beats, and a larger soft chromatic fthora of Δι */
const fixed=new WeakSet,scalePath=(d,k,cy)=>d.replace(/([Mlqc])([^Mlqcz]*)/g,(_,c,a)=>c+a.trim().split(/[ ,]+/).map((v,i)=>+(c==='M'&&i%2?(v-cy)*k+cy:v*k).toFixed(1)).join(' '));
function fixHand(L){if(!L||fixed.has(L))return;fixed.add(L);const f='fthoraSoftChromaticDi',g=L[f],k=1.28;
  if(g){const cy=(g[1]+g[2])/2,z=v=>v==null?v:Math.round((v-cy)*k+cy),big=a=>Array.from({length:Math.ceil(a.length*k)},(_,i)=>z(a[Math.min(a.length-1,Math.floor(i/k))]));L[f]=[Math.round(g[0]*k),z(g[1]),z(g[2]),scalePath(g[3],k,cy),big(g[4]),big(g[5])]}
  // the plagal first mode from Κε and the plagal fourth from Γα: the words of the mode, with the name of the note out of another one
  const noted=(to,from,name)=>{if(!L[from]||!L[name]||L[to])return;const cut=g=>{const S=g[3].match(/M[^M]*/g).map(d=>[d,inkBox(d)]).sort((a,b)=>a[1][0]-b[1][0]);let e=S[0][1][2],at=0;S.forEach(([,b],i)=>{if(b[0]-e>30)at=i;e=Math.max(e,b[2])});return[S.slice(0,at),S.slice(at)]},P=L[from],[A,Pa]=cut(P),[,Ke]=cut(L[name]),dx=Pa[0][1][0]-Ke[0][1][0],mv=d=>d.replace(/M(-?[\d.]+)/g,(_,x)=>'M'+(+x+dx).toFixed(1)),r=Math.max(...Ke.map(k=>k[1][2]))+dx;L[to]=[Math.round(r+(P[0]-Math.max(...Pa.map(k=>k[1][2])))),P[1],P[2],[...A.map(a=>a[0]),...Ke.map(k=>mv(k[0]))].join(''),P[4],P[5]]};
  noted('p1k','p1','m1k');noted('p4t','p4','m3');noted('p2d','p2v','m2');noted('m2p','m2','p2');
  noted('_2d','p2','m4p');noted('_2k','p2','m1k');noted('vp','vz','m1');noted('_2v','m2','leg');
  // an opening with a fthora over the name of its note
  const move=(d,x0,y0)=>d.replace(/M(-?[\d.]+)[ ,]*(-?[\d.]+)/g,(_,x,y)=>`M${(+x+x0).toFixed(1)} ${(+y+y0).toFixed(1)}`),boxOf=B=>[Math.min(...B.map(q=>q[0])),Math.min(...B.map(q=>q[1])),Math.max(...B.map(q=>q[2])),Math.max(...B.map(q=>q[3]))],inks=d=>d.match(/M[^M]*/g).map(inkBox);
  const over=(to,from,fth,k)=>{const H=L[from],q0=L[fth];if(!H||!q0||L[to])return;const F=scalePath(q0[3],k,0),S=inks(H[3]).sort((a,b)=>a[0]-b[0]);let e=S[0][2],at=0;S.forEach((b,i)=>{if(b[0]-e>30)at=i;e=Math.max(e,b[2])});
    const D=boxOf(S.slice(at)),b=boxOf(inks(F)),dx=(D[0]+D[2])/2-(b[0]+b[2])/2,dy=D[1]-26-b[3],sky=H[4].slice();for(let i=Math.floor((b[0]+dx)/10);i<=(b[2]+dx)/10;i++)if(i>=0&&i<sky.length)sky[i]=Math.min(sky[i]??0,Math.round(b[1]+dy));
    L[to]=[Math.max(H[0],Math.round(b[2]+dx+20)),Math.min(H[1],Math.round(b[1]+dy)),H[2],H[3]+move(F,dx,dy),sky,H[5]]};
  const Pd='fthoraDiatonicPa',Nd='fthoraDiatonicNiLow',Ph='fthoraHardChromaticPa';
  over('m4pm','m4p',f,.56);over('m1kf','m1k',Pd,.82);over('p1kf','p1k',Pd,.82);over('p2dh','_2d',Ph,.72);over('p2n','_2d','fthoraHardChromaticDi',.72);over('p2k','_2k',Ph,.72);
  over('m2vh','_2v',Ph,.72);over('legc','leg',f,.56);over('vze','vz','fthoraEnharmonic',.9);over('p4n','p4','fthoraDiatonicNiHigh',.82);over('p4tf','p4t',Nd,.82);over('p4c','p4',f,.56);over('p4h','p4',Ph,.72);
  // openings put together: words of one, names of notes, steps that lead to the first note, and fthores
  const LK1=.15,parts=id=>{const S=(L[id]?.[3].match(/M[^M]*/g)||[]).map(d=>[d,inkBox(d)]).sort((a,b)=>a[1][0]-b[1][0]),C=[];let e=-1e9;for(const q of S){if(q[1][0]-e>30||!C.length)C.push([]);C[C.length-1].push(q);e=Math.max(e,q[1][2])}return C.map(c=>c.map(q=>q[0]).join(''))};
  const letters=t=>{let x=0,d='';for(const ch of t){const g=LETTERS[ch];if(!g)continue;d+=move(scalePath(g[1],LK1,0),x,0);x+=g[0]*LK1}return d};
  const put=(to,...P)=>{if(L[to])return;let d='',x=0,last=null;for(const[k,v,z,at]of P){let D='',b;
      if(k==='w')D=parts(v).slice(0,-1).join('');else if(k==='n')D=parts(v).pop()||'';else if(k==='h')D=parts(v)[0]||'';else if(k==='t')D=letters(v);else if(typeof v==='function')D=v();else if(L[v])D=scalePath(L[v][3],z||.55,0);
      if(!D)return;b=boxOf(inks(D));
      if(k==='f'||k==='u'){const lb=last;let fx,fy;if(at==null){fx=(lb[0]+lb[2])/2-(b[0]+b[2])/2;fy=lb[1]-(k==='u'?34:26)-b[3]}else{fx=lb[0]+(lb[2]-lb[0])*at-(b[0]+b[2])/2;fy=-70-b[3]}D=move(D,fx,fy);b=boxOf(inks(D));d+=D;x=Math.max(x,b[2]);last=k==='u'?[Math.min(lb[0],b[0]),b[1],Math.max(lb[2],b[2]),lb[3]]:lb;continue}
      if(d){D=move(D,x+(k==='s'?34:52)-b[0],0);b=boxOf(inks(D))}d+=D;x=Math.max(x,b[2]);last=b}
    const I=inks(d),B=boxOf(I),n=Math.ceil(B[2]/10)+1,t=Array(n).fill(null),u=Array(n).fill(null);for(const q of I)for(let i=Math.max(0,Math.floor(q[0]/10));i<=q[2]/10&&i<n;i++){t[i]=Math.min(t[i]??1e9,Math.round(q[1]));u[i]=Math.max(u[i]??-1e9,Math.round(q[3]))}
    L[to]=[Math.round(B[2]+20),Math.round(B[1]),Math.round(B[3]),d,t,u]};
  const Sd=f,Hd='fthoraHardChromaticDi',En='fthoraEnharmonic',up4='oligonYpsiliRight',up5='oligonYpsiliLeft',up7='oligonKentimaYpsiliMiddle',up3='oligonKentimaAbove',up2='oligonKentimataBelow',dn2='runningElafron',F=(id,at,z=.82)=>['f',id,z,at],w=id=>['w',id],n=id=>['n',id],S=(id,z)=>['s',id,z];
  // the letter of a note over a sign, as in a martyria
  const mart=(l,sign)=>()=>{const D=sign(),A=L[l]&&scalePath(L[l][3],.8,0);if(!D||!A)return'';const p=boxOf(inks(D)),q=boxOf(inks(A));return move(D+move(A,(p[0]+p[2])/2-(q[0]+q[2])/2,p[1]-22-q[3]),0,35-p[3])};
  // the old sign of the third mode: two steps one after the other, with a gorgon and two dots
  const nana=()=>{if(!L.oligon||!L[up2]||!L.gorgonAbove||!L.dipli)return'';const g=scalePath(L.gorgonAbove[3],.5,0),q=boxOf(inks(g)),e=scalePath(L.dipli[3],.5,0),r=boxOf(inks(e));return scalePath(L.oligon[3],.42,0)+move(scalePath(L[up2][3],.42,0),165,-52)+move(g,22-q[0],34-q[1])+move(e,120-r[0],44-r[1])};
  // an old fthora: a ring on a line that comes back and goes on lower
  const old=()=>{const ring=(r,q)=>{const c=(r*.5523).toFixed(1),v=q;return`M${66+r} 0c0 ${v*c} ${c-r} ${v*r} ${-r} ${v*r}c${-c} 0 ${-r} ${-v*(r-c)} ${-r} ${-v*r}c0 ${-v*c} ${r-c} ${-v*r} ${r} ${-v*r}c${c} 0 ${r} ${v*(r-c)} ${r} ${v*r}z`};return ring(24,1)+ring(15,-1)+'M0 -4l133 0l5 6l-17 21l70 0l0 8l-84 0l-3 -6l17 -21l-121 0z'};
  put('m1f',w('m1'),n('m1'),F(Pd));put('m1kk',w('m1'),n('m1k'),F('fthoraDiatonicKe'));put('m1kc',w('m1'),n('m1k'),F(Sd,null,.56));put('m1t',['h','m1'],['t','α΄.'],S(up4),F(Pd,.36));put('m1s',w('m1'),n('m1'),F(Pd),S('oligonKentimaMiddle'),['f',old,1,.45]);
  put('m2m',['h','m2'],['d',mart('L_vou',()=>parts('p2')[2]||'')],F(Ph,null,.72));
  put('m3n',['h','m3'],['d',nana],n('m3'),F('fthoraDiatonicGa'));put('m3g',['h','m3'],['t','γ΄.'],n('m3'));put('m3p',w('m3'),n('m3'),F('fthoraDiatonicGa'),S(dn2,.5));put('m3f',w('m3'),n('m3'),F(Nd));
  put('m4v',w('m4p'),S(dn2,.5));put('m4vm',w('m4p'),S(dn2,.5),n('leg'),F(Sd,null,.56));put('m4pf',w('m4p'),n('m1'),F(Pd));put('m4df',w('m4p'),n('m4p'),F('fthoraDiatonicDi'));put('m4n',w('m4p'),n('m4p'),F(Hd,null,.72));put('m4k',['h','m4p'],['t','Δ΄.'],n('m4p'),F('chroaKliton',null,.9));
  put('p1t',w('p1'),n('p1'),S(up4),F(Pd,.36));put('p1ky',w('p1'),n('m1k'),['u',up4,.42]);put('p1pk',w('p1'),n('p1'),F(Pd),n('m1k'),['u',up4,.42]);put('p1z',w('p1'),n('p1'),F(Pd),S(up5),F(En,.75));
  put('p2x',w('p2'),S(up3),F(Hd,.84,.72));put('p2vd',w('p2'),n('leg'),F(Sd,null,.56),S(up2));put('p2dt',w('p2'),S(up3),n('m4p'),F(Sd,null,.56));put('p2ks',w('p2'),S(up4),n('m1k'),F(Sd,null,.56));put('p2pg',w('p2'),n('m1'),F(Sd,null,.56),S(up2));put('p2ni',w('p2'),n('p4'),F(Ph,null,.72));put('p2no',w('p2'),S(up7,.5),n('p4'),F(Ph,null,.72));
  const zo=()=>mart('L_zo',()=>L.sZ?scalePath(L.sZ[3],.95,0):'')();
  put('vge',w('vg'),n('m3'),F(En));put('v7e',w('vz'),S(up7,.5),F(En,1.08));put('v7d',w('vz'),S(up7,.5),F('fthoraDiatonicZo',1.02,.62));put('v7m',['h','vz'],['d',zo],S(up7,.5));put('v4m',['h','vz'],['d',zo],S(up4));put('v5m',['h','vz'],['d',zo],S(up5));
  put('p4f',w('p4'),n('p4'),F(Nd));put('p4o',w('p4'),n('p4'),S(up7,.5),F('fthoraDiatonicNiHigh',1.06,.75));put('p4on',w('p4'),n('p4'),S(up7,.5),F(Hd,1.12,.66));put('p4x',w('p4'),S(up3),F(Nd,.84));
  // a bow for the numbers of the rhythm: the one of the koronis without its dot
  if(L.koronis&&!L.bow){const g=L.koronis,S=g[3].match(/M[^M]*/g).sort((a,b)=>{const p=inkBox(a),q=inkBox(b);return(q[2]-q[0])-(p[2]-p[0])}),b=inkBox(S[0]),n=Math.ceil(b[2]/10)+1;L.bow=[g[0],b[1],b[3],S[0],Array(n).fill(b[1]),Array(n).fill(b[3])]}
  // the yfen that ties two signs from below
  const u=L.yfenAbove;if(u){const n=v=>v==null?v:-v;L.yfenBelow=[u[0],-u[2],-u[1],u[3].replace(/([Mlqc])([^Mlqcz]*)/g,(_,c,a)=>c+a.trim().split(/[ ,]+/).map((v,i)=>i%2?-v:+v).join(' ')),u[5].map(n),u[4].map(n)]}
  // the dot is the last closed shape of the simple rest
  const r=L.leimma1,dots=r[3].match(/M[^M]*/g).map(inkBox).sort((a,b)=>(a[2]-a[0])*(a[3]-a[1])-(b[2]-b[0])*(b[3]-b[1])),b=dots[0];
  [['leimma2','dipli'],['leimma3','tripli']].forEach(([id,d])=>{const q=L[d],x=b[0]-inkBox(q[3])[0],y=(b[1]+b[3])/2-(q[1]+q[2])/2,v=L.vareia,p=q[3].replace(/M(-?[\d.]+)[ ,]*(-?[\d.]+)/g,(_,a,c)=>`M${+(+a+x).toFixed(1)} ${+(+c+y).toFixed(1)}`);
    L[id]=[Math.round(Math.max(v[0],x+q[0])),v[1],v[2],v[3]+p,v[4],v[5]]})}
const setHand=n=>{const h=HANDS[n]?.L?n:'';fixHand(HANDS[h].L);window.NEUMES=HANDS[h].L;return h};
/* faces: our own, the free ones, and the user's own files (u:…), which stay on the device */
const FACES={didot:{L:LETTERS,n:'GFS Didot'},neohel:{n:'GFS Neohellenic'},cardo:{n:'Cardo'},garam:{n:'EB Garamond'},titloi:{n:'IsoTuner Τίτλοι',k:1.2,caps:1},megalo:{n:'IsoTuner Μεγαλογράμματη',k:1.05,caps:1},alex:{n:'Alexander',k:1.14},pagella:{n:'TeX Gyre Pagella (σαν Palatino)',k:0.97},nicefore:{n:'GFS Nicefore',k:1.12,caps:1},artem:{n:'GFS Artemisia',k:0.98},solomos:{n:'GFS Solomos',k:1.15},olga:{n:'GFS Olga',k:1.02},porson:{n:'GFS Porson',k:1.16},theok:{n:'GFS Theokritos',k:0.85},gazis:{n:'GFS Gazis',k:1.06},bodoni:{n:'GFS Bodoni Classic',k:1.13},complut:{n:'GFS Complutum',k:0.89},baskerv:{n:'GFS Baskerville',k:1.14},didotc:{n:'GFS Didot Classic',k:1.13},oldst:{n:'Old Standard',k:1.0},gentium:{n:'Gentium Plus',k:1.0},libert:{n:'Libertinus Serif',k:1.07},ini1:{n:'Αρχικά σε πλαίσιο',only:'ini'},ini2:{n:'Αρχικά με κλήμα',only:'ini'},orn:{n:'',only:'orn'}};
function FACE(n,L){FACES[n].L=L;FACES[n].m=null}
/** glyph of a letter in a face: the letter itself, then without polytonic marks, then the capital, then Didot */
function GL(ft,ch){const F=FACES[ft],B=F&&(F.L||F.src)?F:FACES.didot,M=B.m||(B.m=new Map);let r=M.get(ch);if(r)return r;
  const get=c=>B.src?B.src(c):B.L[c],d=ch.normalize('NFD'),b=d[0],tries=[ch,ch.normalize('NFC'),/[\u0301\u0342]/.test(d)?(b+'\u0301').normalize('NFC'):b,b,b==='ς'?'σ':b,b.toUpperCase()];
  for(const c of tries)if(r=get(c))break;r=r||LETTERS[ch]||LETTERS[ch.normalize('NFC')]||LETTERS['·'];M.set(ch,r);return r}
const FK=ft=>FACES[ft]?.L||FACES[ft]?.src?FACES[ft].k||1:1;
const textW=(s,z,ft)=>{let w=0;for(const ch of s)w+=GL(ft,ch)[0];return w*z/1000};
const _bb=new Map;function inkBox(d){let q=_bb.get(d);if(q)return q;let x=0,y=0,a=1e9,b=1e9,c=-1e9,e=-1e9;const re=/([Mlqcz])([^Mlqcz]*)/g,at=(u,v)=>{a=Math.min(a,u);c=Math.max(c,u);b=Math.min(b,v);e=Math.max(e,v)};let m;while(m=re.exec(d)){const n=m[2].trim()?m[2].trim().split(/[ ,]+/).map(Number):[],k={M:2,l:2,q:4,c:6}[m[1]];if(!k)continue;if(m[1]==='M'){x=n[0];y=n[1];at(x,y);continue}for(let i=0;i<n.length;i+=k){x+=n[i+k-2];y+=n[i+k-1];at(x,y)}}q=[a,b,c,e];_bb.set(d,q);return q}
/** faces that a score asks for */
const wants=doc=>{const S={...DEF,...doc.set};return[...new Set(doc.items.filter(e=>e.k==='tx'&&e.ft).map(e=>e.ft)),S.ft,S.fl,S.ini,(S.orn||S.ot||S.oe)&&'orn'].filter(Boolean)};
fixHand(NEUMES);
/** signs that carry an initial: the marked ones, the first syllable of every paragraph, and of the piece when nothing is marked */
function bigSet(doc,LYR){const big=new Set,I=doc.items,any=I.some((e,i)=>e.big&&LYR[i]);let fresh=!any;I.forEach((e,i)=>{if(e.k==='am'||(e.k==='br'&&e.p))fresh=true;else if(e.k==='n'&&LYR[i]){if(e.big||(fresh&&e.big!==0))big.add(i);fresh=false}});return big}
/* colours: opening martyries, martyries, fthores and alterations, ison, expression, gorga, initials */
const COLS={ch:'Αρκτική μαρτυρία και αγωγή',cm:'Μαρτυρίες',cf:'Φθορές και αλλοιώσεις',ci:'Ίσο',cx:'Σημεία έκφρασης',co:'Γοργά και αργά',ca:'Αρχιγράμματα',ct:'Ποιητικό κείμενο',cz:'Τίτλος',cd:'Διάκοσμος'},CROLE={f:'cf',a:'cf',x:'cx',o:'co'};
/* ornaments: name, part of the width between the margins they take at size 100, group */
const ORNS={pag1:['Παγώνια με ποτήριο',.78,0],pag2:['Παγώνια με σταυρό',.62,0],pag3:['Παγώνια στο κλήμα',.9,0],pag4:['Επίτιτλο με παγώνια',.86,0],pag5:['Παγώνι με ανοιχτή ουρά',.4,0],
  pou3:['Πουλιά με σταυρό',.62,1],pou2:['Πουλιά πάνω σε κλήμα',.9,1],pou1:['Κλήμα με σταφύλια',.8,2],v71:['Ταινία με άνθη',.8,2],v15:['Ανθέμια σε έλικες',.6,2],v70:['Άκανθος',.4,2],v60:['Στεφάνωμα με έλικες',.72,2],v59:['Γιρλάντα με καρπούς',.4,2],v87:['Κλαδί βελανιδιάς',.7,2],1:['Βλαστός',.52,2],4:['Έλικες',.52,2],
  plex:['Πλοχμός με σταυρούς',.8,3],3:['Πλοχμός',.52,3],anth:['Σειρά ανθεμίων',.8,3],2:['Γραμμή με άνθος',.52,3],v84:['Ρόδακας',.55,3],v46:['Κρίνος',.6,3],v69:['Κρεμαστό',.5,3],v75:['Καλλιγραφικό',.4,3],v88:['Λεπτή γραμμή',.55,3],v82:['Γραμμή με μαργαριτάρι',.5,3],v85:['Κυματιστή γραμμή',.5,3]},ORNG=['Παγώνια','Πουλιά','Κλήματα και άνθη','Πλοχμοί και γραμμές'];
// an ornament travels as one letter of a private kind
const ornCh=id=>{const c=String.fromCharCode(0xE000+Object.keys(ORNS).indexOf(String(id)));FACES.orn.L[c]??=FACES.orn.L[id];return c};
const PNUM={'':'Αυτόματα: κάτω στη μέση',no:'Χωρίς αρίθμηση',bm:'Κάτω στη μέση',br:'Κάτω δεξιά',bl:'Κάτω αριστερά',bo:'Κάτω έξω (σαν βιβλίο)',tm:'Πάνω στη μέση',tr:'Πάνω δεξιά',tl:'Πάνω αριστερά',to:'Πάνω έξω (σαν βιβλίο)'};
/** running head: small text over a thin line */
function head(p,s,W,mg,al){let z=3.4;while(textW(s,z)>W-2*mg&&z>2)z-=.1;const w=textW(s,z),y=mg*.62;p.ops.push({t:'x',s,x:al==='l'?mg:al==='r'?W-mg-w:W/2-w/2,y,z},{t:'l',x1:mg,x2:W-mg,y:y+1.5,w:.12})}
/* ---------- neat setting: the lines of a paragraph are chosen together, so that none is loose next to a tight one ---------- */
const afterStop=q=>q&&(q.e.k==='m'||q.e.k==='rest'||q.e.k==='bar');
/** space before a sign, against the usual: more after a martyria, less while a syllable is held */
const spaceOf=(q,pv)=>afterStop(pv)?1.35:q.e.k==='m'||q.e.k==='bar'?.85:q.e.k==='n'&&!q.e.ly&&!q.cap?.8:1;
function breakLines(U,IW,GAP){const n=U.length,best=[0],from=[0],W=U.map(u=>u.q.reduce((s,q)=>s+q.w,0)),inner=U.map(u=>u.q.slice(1).reduce((s,q,i)=>s+spaceOf(q,u.q[i]),0)),lead=U.map((u,i)=>i?spaceOf(u.q[0],U[i-1].q[U[i-1].q.length-1]):0);
  for(let j=1;j<=n;j++){best[j]=1e18;let w=0,g=0;for(let i=j-1;i>=0;i--){w+=W[i];g+=inner[i]+(i<j-1?lead[i+1]:0);const room=IW-w-(U[i].q[0].cap?.w||0),r=g?(room/g-GAP)/GAP:0,last=j===n;if(i<j-1&&(room<0||r<-.42))break;
      let c=last?(r<0?(r/.42)**2*4:room>IW*.62&&i?2.5:0):r<0?(r/.42)**2*2.2:r*r*1.6+(r>1.6?(r-1.6)*8:0);
      if(!last&&!g&&room>IW*.08)c+=60;
      if(!last){const stop=k=>k>=0&&k<n&&afterStop(U[k].q[U[k].q.length-1]),b=U[j].q[0];if(stop(j-1))c-=1.3;else c+=(stop(j)?1.6:stop(j+1)?.7:0)+(stop(j-2)?1:0);   // a line ends with its phrase, and leaves no single sign of it behind
        const z=U[j-1].q.filter(q=>q.e.k==='n').pop()?.e;if(z&&(z.x==='heteron'||(z.x==='omalon'&&z.xp!=='c')||z.y))c+=7;   // what ties two signs is not cut in two
        if(b.e.k==='n'&&!b.e.ly)c+=.7}
      c+=.15+best[i];if(c<best[j]){best[j]=c;from[j]=i}}}
  const out=[];for(let j=n;j>0;j=from[j])out.unshift(U.slice(from[j],j));return out}
function layout(doc,opt={}){
  const S={...DEF,...doc.set};THICK=S.bold;setHand(S.sg);const paged=!opt.width,[pw,ph,mg0]=PAPER[S.paper],W=opt.width||pw,mg=opt.width?4:mg0,IW=W-2*mg,K=.0188*S.size/100,Z=5.1*S.lyr/100*FK(S.fl),GAP=3.1*S.gap/100;
  const st=walk(doc),LYR=lyrics(doc),pages=[];let pg={w:W,h:ph,ops:[]},y=mg;pages.push(pg);if(paged&&opt.from){y=opt.from;pg.cont=true}   // goes on below what another score has left
  const CC=k=>/^#[0-9a-f]{6}$/i.test(S[k]||'')?S[k]:undefined;
  const op=o=>pg.ops.push(o),TT={w:S.tb,sl:S.ti,c:CC('cz')},LT={w:S.lb,sl:S.li,c:CC('ct')},txt=(s,x,yy,z,al,ft,sty)=>{const w=textW(s,z,ft);op({t:'x',s,x:al==='m'?x-w/2:al==='e'?x-w:x,y:yy,z,ft,...sty});return w},FL=S.fl,FT=S.ft;
  // an ornament in the middle; k: how much of its size, for a narrow place
  const orna=(id,sz,k=1)=>{const g=FACES.orn.L?.[id];if(!g||!Object.hasOwn(ORNS,id))return null;const b=inkBox(g[1]),z=Math.min(IW*ORNS[id][1]*sz/100,IW)*k/(b[2]-b[0]);return{h:(b[3]-b[1])*z,put(y){op({t:'x',s:ornCh(id),x:W/2-(b[0]+b[2])/2*z,y:y-b[1]*z,z:z*1000,ft:'orn',c:CC('cd')})}}};
  // heading
  {const o=S.ot&&orna(S.ot,S.otz);if(o){o.put(y);y+=o.h+3.6}}
  if(doc.title){let z=8.2*S.tit/100*FK(FT);while(textW(doc.title,z,FT)>IW&&z>3.4)z-=.2;y+=z*(FACES[FT]?.caps?1.02:.95);txt(doc.title,W/2,y,z,'m',FT,TT);y+=3.2}
  if(doc.sub){let z=4.2*FK(FL);while(textW(doc.sub,z,FL)>IW&&z>2.6)z-=.1;y+=4;txt(doc.sub,W/2,y,z,'m',FL,LT);y+=1.6}
  {const o=S.orn&&orna(S.orn,S.oz);if(o){y+=2.6;o.put(y);y+=o.h+1.6}}
  // an opening martyria: `fx` moves it between the margins (-1…1), `fy` up or down in mm. Moved up, it gives its room back
  const OMs=.042*Math.min(1,S.size/100)*S.amz/100,opening=(id,mv,fx,fy,tempo)=>{const g=id&&NEUMES[id],tp=tempo&&NEUMES[tempo];if(!g&&!tp)return;const h=Math.max(g?-g[1]*OMs:0,tp?(tp[2]-tp[1])*.026:0),dn=(g?g[2]*OMs:1.5)+5.5;
    if((mv!=='h'||upTo&&doc.items.length>upTo)&&paged&&y+h+3+dn+24>ph-mg&&(pg.ops.length||pg.cont)){pg={w:W,h:ph,ops:[]};pages.push(pg);y=mg}if(mv!=='h')(pg.rows??=[]).push(pg.ops.length);y+=h+3;
    if(g){const w=g[0]*OMs,fr=(IW-w)/2;op({t:'g',id,x:Math.max(1,Math.min(W-w-1,W/2-w/2+fx*fr)),y:Math.max(1-g[1]*OMs,Math.min(y+fy,paged?ph-2-g[2]*OMs:1e9)),k:OMs,i:-1,mv,fr,y0:y,c:CC('ch')})}
    if(tp)op({t:'g',id:tempo,x:W-mg-tp[0]*.026,y:y-tp[2]*.026+1,k:.026,i:-1,c:CC('ch')});y+=dn-(tp?0:Math.min(h+3+dn,Math.max(0,-fy)))};
  // about how high the next n texts are, for a heading that must not leave them
  const tall=(i,n)=>{let h=0;for(let j=i;j<i+n;j++){const e=doc.items[j];if(e?.k!=='tx'||(e.tb&&opt.ref))continue;const F=e.ft||FL,z=(e.z||12)*.3528*FK(F),lh=(e.z||12)*.3528*1.42;h+=1.5;for(const p of e.p)h+=lh*(Math.ceil(textW(p.r.map(r=>r[0]).join(''),z,F)*1.04/IW)+.18)}return Math.min(h,ph*.5)};
  // words that are not sung: paragraphs of runs [text, 1 bold | 2 slanted, colour], over the whole width
  const prose=(e,i)=>{if(e.tb&&opt.ref)return;const F=e.ft||FL,z=(e.z||12)*.3528*FK(F),lh=(e.z||12)*.3528*1.42,sp=textW(' ',z,F);let h=null;const box=()=>{h={t:'h',i,x:mg-1.5,y:y-.6,w:IW+3,h:1.2};op(h)};
    y+=1.5;const nx=doc.items[i+1],lead=e.p.length===1&&nx&&(nx.k!=='tx'||(e.z||12)>=16)?(rows0=>rows0<=1?(e.kp?tall(i+1,e.kp):20):rows0<=4&&nx.k!=='tx'?(rows0-1)*lh+20:0)(Math.ceil(textW(e.p[0].r.map(r=>r[0]).join(''),z,F)*(textW(e.p[0].r.map(r=>r[0]).join(''),z,F)>IW?1.03:1)/IW)):0;   // a few lines over music go with it
    if(paged&&y+lh+lead>ph-mg&&(pg.ops.length||pg.cont)){pg={w:W,h:ph,ops:[]};pages.push(pg);y=mg}(pg.rows??=[]).push(pg.ops.length);if(e.nm)(pg.at??=[]).push(e.nm);box();
    for(const p of e.p.length?e.p:[{r:[]}]){
      // words, each made of pieces that may differ in weight
      const words=[];let cur=null;for(const[t0,f,c,to]of p.r)for(const q of (t0+(to&&opt.ref?.[to]?` (σελ. ${opt.ref[to]})`:'')).normalize('NFC').split(/(\s+)/)){if(!q)continue;if(/^\s/.test(q)){cur=null;continue}const w=textW(q,z,F);
        if(!cur)words.push(cur={w:0,q:[]});
        if(cur.w+w>IW){for(const ch of q){const k=textW(ch,z,F);if(cur.w+k>IW)words.push(cur={w:0,q:[]});cur.q.push([ch,f,c,k,to]);cur.w+=k}}else{cur.q.push([q,f,c,w,to]);cur.w+=w}}
      const rows=[];let R=[],rw=0;for(const w of words){if(R.length&&rw+sp+w.w>IW){rows.push([R,rw]);R=[];rw=0}rw+=(R.length?sp:0)+w.w;R.push(w)}rows.push([R,rw]);
      const label=rows.length===1&&p.r.length&&p.r.every(r=>r[1]&1||!r[0].trim())&&p!==e.p[e.p.length-1];   // a name of who speaks stays with what he says
      rows.forEach(([R,rw],n)=>{if(paged&&y+lh*(label?2.1:1)>ph-mg&&(pg.ops.length>1||pg.cont)){pg.end=y;pg={w:W,h:ph,ops:[]};pages.push(pg);y=mg;(pg.rows??=[]).push(0);box()}
        const last=n===rows.length-1,a=p.a||'j',g=a==='j'&&!last&&R.length>1?sp+(IW-rw)/(R.length-1):sp;let x=mg+(a==='m'?(IW-rw)/2:a==='r'?IW-rw:0);
        for(const w of R){for(const[s,f,c,k,to]of w.q){if(to)(pg.to??=[]).push({id:to,x,y,w:k+g,h:lh});op({t:'x',s,x,y:y+lh*.72,z,ft:F,w:f&1?30:0,sl:f&2?12:0,c:/^#[0-9a-f]{6}$/i.test(c||'')?c:to&&!opt.ref?'#1c4f8f':undefined});x+=k}x+=g}y+=lh;h.h=y-h.y+.4;pg.end=y});
      y+=lh*.18}
    y+=2.4};
  // a text marked `up` at the beginning stands over the opening martyria
  let upTo=0;while(doc.items[upTo]?.k==='tx'&&doc.items[upTo].up){prose(doc.items[upTo],upTo);upTo++}
  opening(MODES[doc.mode]?doc.mode:'','h',doc.fx||0,doc.fy||0,doc.tempo);
  if(!MODES[doc.mode]&&!doc.tempo&&y>mg)y+=4;
  // boxes
  // the big initial: on the signs marked with `big`, or on the first syllable
  const big=S.ini&&(FACES[S.ini]?.L||FACES[S.ini]?.src)?bigSet(doc,LYR):new Set;
  const capOf=i=>{const c=plain([...LYR[i]][0]).replace('σ','ς').replace('ς','σ').toUpperCase(),g=GL(S.ini,c),b=inkBox(g[1]),fr=FACES[S.ini].only==='ini',h=(S.ini==='ini1'?17:S.ini==='ini2'?21:13.5)*S.inz/100,z=h/((b[3]-b[1])||700)*1000;return{c,z,h,w:(b[2]-b[0])*z/1000+2.2,dx:-b[0]*z/1000,dy:b[3]*z/1000,fr}};
  const B=doc.items.map((e,i)=>{let b;if(e.k==='n')b=buildNeume(e,doc.items.slice(i+1).find(q=>q.k==='n'));
    else if(e.k==='m'){const p=e.p??st[i].p;b=buildMartyria(p,e.s||signAt(p,st[i].st),e.f);if(S.msz!==100){const m=S.msz/100,cy=(b.top+b.bot)/2,v=y=>cy+(y-cy)*m;for(const q of b.parts){q.x*=m;q.y=v(q.y);q.k=(q.k||1)*m}b.x0*=m;b.x1*=m;b.top=v(b.top);b.bot=v(b.bot)}}
    else if(e.k==='br'||e.k==='am'||e.k==='tx')return{i,e,br:1,am:e.k!=='br'};else b=e.k==='tp'?buildTempo(e.id):buildOther(e.id,e.o);
    const cap=big.has(i)?capOf(i):null,ly=e.k==='n'?(cap?[...LYR[i]].slice(1).join('').normalize('NFC'):LYR[i]):'',lw=ly?textW(ly,Z,FL):0,l=Math.max((b.c-b.x0)*K,lw/2),r=Math.max((b.x1-b.c)*K,lw/2);return{i,e,b,l,r,w:l+r,lw,ly,cap}});
  // lines: a martyria, a rest or a barline never starts one
  const lines=[];let cur=[],cw=0;const flush=end=>{if(cur.length)lines.push({c:cur,end});cur=[];cw=0};
  const units=[];for(const [n,q] of B.entries()){const u=units[units.length-1];if(!q.br&&u&&!u.br&&(q.e.k==='m'||q.e.k==='tp'&&(!B[n+1]||B[n+1].br)&&u.q[u.q.length-1].e.k==='m'||q.e.k==='bar'||q.e.id==='breath'||q.e.id==='stavros'))u.q.push(q);else units.push({q:[q],br:q.br})}
  if(S.neat){let par=[];const close=br=>{const L=par.length?breakLines(par,IW,GAP):[];L.forEach((u,i)=>lines.push({c:u.flatMap(x=>x.q),end:i===L.length-1}));if(br){if(L.length)lines[lines.length-1].c.push(br);else lines.push({c:[br],end:true})}par=[]};
    for(const u of units){if(u.q[0].am){close();lines.push({c:[],end:true,am:u.q[0]});continue}if(u.br){close(u.q[0]);continue}if(u.q[0].cap&&par.length)close();par.push(u)}close()}
  else for(const u of units){if(u.q[0].am){flush(true);lines.push({c:[],end:true,am:u.q[0]});continue}if(u.br){cur.push(u.q[0]);flush(true);continue}const cp=u.q.find(q=>q.cap);if(cp){if(cur.length)flush(true);cw=cp.cap.w}const w=u.q.reduce((s,q)=>s+q.w,0)+GAP*(u.q.length-1);if(cur.length&&cw+GAP+w>IW)flush(false);cw+=(cur.length?GAP:0)+w;cur.push(...u.q)}
  flush(true);
  const ISL=(S.isd-100)*1.4;   // the ison notes higher above the signs
  for(const L of lines){if(L.am?.e.k==='tx'){if(L.am.i>=upTo)prose(L.am.e,L.am.i);continue}if(L.am){const e=L.am.e;opening(e.id,L.am.i,e.fx||0,e.fy||0);continue}const c=L.c.filter(q=>!q.br),par=L.c.some(q=>q.br&&q.e.p);if(!c.length){y+=6;continue}
    let top=-120,bot=70;for(const q of c){const y0=q.e.y,y1=c[c.indexOf(q)-1]?.e.y;top=Math.min(top,q.b.iso?q.b.iso.y-ISL-170*S.isz/100:0,q.b.top-(y0===1?130:0),y1===1?q.b.top-130:0);bot=Math.max(bot,q.b.bot+(y0===2||y1===2?135:0));
      const pq=c[c.indexOf(q)-1];if(pq&&q.e.k==='n'&&pq.e.k==='n'&&(pq.e.x==='heteron'||ahead(doc.items,pq.i))){const g=NEUMES[pq.e.x];bot=Math.max(bot,Math.max(footOf(q.b),footOf(pq.b))+34+g[2]-g[1])}}
    const ly=bot*K+Z*.98+(S.ld-100)*.03,hasL=c.some(q=>q.lw||q.cap),cap=c.find(q=>q.cap)?.cap,dn=hasL?ly+Z*.3+(cap?.fr?1.2:0):bot*K,up=Math.max(-top*K,cap?cap.h-ly-(cap.fr?1.2:0):0),h=up+dn,CW=cap?cap.w:0;
    if(paged&&y+h>ph-mg&&(pg.ops.length||pg.cont)){pg={w:W,h:ph,ops:[]};pages.push(pg);y=mg}(pg.rows??=[]).push(pg.ops.length);
    const y0=y+up,nat=CW+c.reduce((s,q)=>s+q.w,0),gaps=c.length-1,wt=c.map((q,i)=>i?S.neat?spaceOf(q,c[i-1]):1:0),sumW=S.neat?wt.reduce((a,b)=>a+b,0):gaps;let g=GAP;const full=(IW-nat)/Math.max(1,sumW);if(gaps&&(!L.end||full<GAP*1.25))g=full;
    let x=mg+(L.end&&g===GAP&&!lines.some(z=>!z.end)?Math.max(0,(IW-nat-GAP*sumW)/2):0);const LY=y0+ly;if(cap){op({t:'x',s:cap.c,x:x+cap.dx,y:LY+(cap.fr?1.2:0)-cap.dy,z:cap.z,ft:S.ini,c:CC('ca')});x+=CW}
    for(const q of c){const ox=x+q.l-q.b.c*K;q.x=x;op({t:'h',i:q.i,x:x-g*.5,y:y0-up-1,w:q.w+g,h:h+2});
      q.cx=x+q.l;
      for(const p of q.b.parts){const o={t:'g',id:p.id,x:ox+p.x*K,y:y0+p.y*K,k:K*(p.k||1),i:q.i,yb:p.y*K,r:p.r,c:q.e.k==='m'?CC('cm'):q.e.k==='tp'?CC('ch'):CC(CROLE[p.r])};op(o);if(p.id==='heteron')q.het=o;if(p.id==='omalon')q.oma=o}
      if(q.e.k==='n'){const pv=c[c.indexOf(q)-1]&&c.slice(0,c.indexOf(q)).reverse().find(z=>z.e.k==='n');
        if(pv?.het){const w=NEUMES.heteron[0]*K,a=pv.cx-(pv.b.x1-pv.b.x0)*K*.25,d=q.cx+1-a;if(d>w*.7&&d<w*2.6){pv.het.x=a;pv.het.sx=d/w;
          // it passes under everything that hangs from the second sign
          const low=Math.max(footOf(q.b,-1e9,q.b.c+60),footOf(pv.b)),y=y0+(low+34-NEUMES.heteron[1])*K;if(y>pv.het.y){pv.het.y=y;pv.het.yb=y-y0}}}
        if(pv?.oma&&c.indexOf(pv)===c.indexOf(q)-1&&ahead(doc.items,pv.i)){const g=NEUMES.omalon,e1=pv.cx+(pv.b.x1-pv.b.c)*K,s2=q.cx-(q.b.c-q.b.x0)*K,y=y0+(Math.max(footOf(pv.b),footOf(q.b))+24-g[1])*K;pv.oma.x=(e1+s2)/2-g[0]*K*.52;pv.oma.y=y;pv.oma.yb=y-y0}
        if(pv?.e.y){const lo=pv.e.y===2,id=lo?'yfenBelow':'yfenAbove',g=NEUMES[id],w=g[0]*K,d=q.cx-pv.cx,ty=lo?Math.max(pv.b.bot,q.b.bot)+24-g[1]:Math.min(pv.b.top,q.b.top)-24-g[2];op({t:'g',id,x:pv.cx,y:y0+ty*K,k:K,sx:d/w,i:pv.i,yb:0,r:'m'})}}
      if(q.b.iso){const z=235*K*S.isz/100,w=textW(q.b.iso.s,z);op({t:'x',s:q.b.iso.s,x:x+q.l-w/2+(q.b.iso.x||0)*K,y:y0+(q.b.iso.y-ISL)*K,z,i:q.i,w:S.isb,c:CC('ci')})}
      if(q.b.foot){const z=235*K,w=textW(q.b.foot.s,z);op({t:'x',s:q.b.foot.s,x:x+q.l-w/2+(q.b.foot.x?q.b.foot.x*K:q.b.iso&&!q.b.iso.side?-w*1.7:0),y:y0+q.b.foot.y*K,z,i:q.i,b:1,c:CC('cm')})}
      if(q.b.foot?.bow&&NEUMES.bow){const g=NEUMES.bow,k=K*150/(inkBox(g[3])[2]-inkBox(g[3])[0]),w=textW(q.b.foot.s,235*K);op({t:'g',id:'bow',x:x+q.l+(q.b.foot.x?q.b.foot.x*K:q.b.iso&&!q.b.iso.side?-w*1.2:0)-(inkBox(g[3])[0]+inkBox(g[3])[2])/2*k,y:y0+(q.b.foot.y-196)*K-g[2]*k,k,i:q.i,yb:0,r:'m',c:CC('cm')})}
      if(q.ly)op({t:'x',s:q.ly,x:x+q.l-q.lw/2,y:LY,z:Z,i:q.i,ft:FL,...LT});
      x+=q.w+g*(wt[c.indexOf(q)+1]??1)}
    pg.end=y+h;y+=h+3.4*S.line/100+1.2+(par?6:0);if(opt.lk)y-=3.4*S.line/100*(1-opt.lk)}
  // the closing ornament takes the room that is left on the page, or stays out
  {const o=S.oe&&orna(S.oe,S.oez);if(o){const room=paged?ph-mg-y-4:1e9,k=Math.min(1,room/o.h);if(k>.45){orna(S.oe,S.oez,k).put(y+4);y+=4+o.h*k;pg.end=y}}}
  if(!paged)pg.h=y+10;
  if(S.neat&&paged&&pages.length>1){
    // a last page with one line only: try to bring it back by closing the lines a little
    if(!opt.lk&&(pages[pages.length-1].rows||[]).length<2){const L=layout(doc,{...opt,lk:.45});if(L.pages.length<pages.length)return L}
    // full pages end at the same height
    for(const p of pages.slice(0,-1)){const R=p.rows||[],k=R.length-1;if(k<1)continue;const add=Math.min(.5,Math.max(0,(ph-mg-p.end)/k));R.forEach((a,i)=>{for(let n=a;n<(R[i+1]??p.ops.length);n++){const o=p.ops[n];o.y+=add*i;if(o.y0!=null)o.y0+=add*i}})}}
  if(paged&&S.hd)pages.slice(1).forEach(p=>head(p,S.hd,W,mg,S.pn==='tm'||S.pn==='tl'?'r':S.pn?.[0]==='t'?'l':'m'));
  if(paged&&S.pn!=='no'&&(S.pn||pages.length>1))pages.forEach((p,i)=>{const n=i+(S.pn0||1),s=String(n),w=textW(s,3.6),[v,a]=S.pn in PNUM&&S.pn?S.pn:'bm',side=a==='o'?(n%2?'r':'l'):a;p.ops.push({t:'x',s,x:side==='r'?W-mg-w:side==='l'?mg:W/2-w/2,y:v==='t'?mg*.62:ph-mg*.5,z:3.6})});
  return{pages,S,st}}

/* ---------- PDF: own small writer, every sign is a vector ---------- */
const num=v=>String(+v.toFixed(3));
function pathOps(d){let o='',x=0,y=0;const re=/([Mlqcz])([^Mlqcz]*)/g;let m;
  while(m=re.exec(d)){const c=m[1],a=m[2].trim()?m[2].trim().split(/[ ,]+/).map(Number):[];
    if(c==='M'){x=a[0];y=a[1];o+=`${num(x)} ${num(-y)} m\n`}
    else if(c==='l')for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];o+=`${num(x)} ${num(-y)} l\n`}
    else if(c==='q')for(let i=0;i<a.length;i+=4){const cx=x+a[i],cy=y+a[i+1],ex=x+a[i+2],ey=y+a[i+3];o+=[x+(cx-x)*2/3,-(y+(cy-y)*2/3),ex+(cx-ex)*2/3,-(ey+(cy-ey)*2/3),ex,-ey].map(v=>+v.toFixed(1)).join(' ')+' c\n';x=ex;y=ey}
    else if(c==='c')for(let i=0;i<a.length;i+=6){o+=[x+a[i],-(y+a[i+1]),x+a[i+2],-(y+a[i+3]),x+a[i+4],-(y+a[i+5])].map(num).join(' ')+' c\n';x+=a[i+4];y+=a[i+5]}
    else o+='h\n'}
  return o}
async function deflate(s){const b=new TextEncoder().encode(s);if(typeof CompressionStream==='undefined')return[b,''];
  const r=new Response(new Blob([b]).stream().pipeThrough(new CompressionStream('deflate')));return[new Uint8Array(await r.arrayBuffer()),'/Filter/FlateDecode']}
async function makePDF(doc){const L=layout(doc);return writePDF([{pages:L.pages,S:L.S,NE:NEUMES}],doc.title||'')}
/** segs: laid out pieces, each with its own hand and pen; marks: [title, page] for the bookmarks */
async function writePDF(segs,title,marks=[]){const U=72/25.4,objs=[],enc=new TextEncoder(),names=new Map,add=v=>objs.push(v);
  add(null);add(null);   // 1 catalog, 2 pages
  const use=async(key,d,stroke)=>{if(!names.has(key)){const n='F'+names.size;names.set(key,[n,0]);const[b,f]=await deflate((stroke?`${stroke} w 1 j `:'')+pathOps(d)+(stroke?'B*':'f*'));names.get(key)[1]=add([`<</Type/XObject/Subtype/Form/BBox[-3000 -3000 6000 6000]${f}/Length ${b.length}>>`,b])}return names.get(key)[0]};
  const kids=[],links=[];
  for(const seg of segs){for(const p of seg.pages){let s='0 g 0 G\n';const Y=v=>num((p.h-v)*U),used=new Set;
    const rgb=c=>{const v=[1,3,5].map(i=>num(parseInt(c.slice(i,i+2),16)/255)).join(' ');return`q ${v} rg ${v} RG\n`};
    // a page may hold the end of one score and the beginning of the next
    for(const{ops,S,NE}of[{ops:p.ops,S:seg.S,NE:seg.NE},...(p.more||[])]){const bold=S.bold,tan=Math.tan(S.slant*Math.PI/180),hk=(S.sg||'')+bold+'_';for(const o of ops){if(o.c)s+=rgb(o.c);if(o.t==='g'){const n=await use('g'+hk+o.id,NE[o.id][3],o.i<0?0:bold);used.add(n);const k=o.k*U,sl=o.i<0||o.r==='m'?0:tan;s+=`q ${num(k*(o.sx||1))} 0 ${num(k*sl)} ${num(k)} ${num((o.x-(o.yb||0)*sl)*U)} ${Y(o.y)} cm /${n} Do Q\n`}
      else if(o.t==='x'){let x=o.x;for(const ch of o.s){const L=GL(o.ft,ch);if(L[1]){const n=await use('t'+(o.w||(o.b?22:0))+'_'+(FACES[o.ft]?.L||FACES[o.ft]?.src?o.ft:'didot')+'/'+ch,L[1],o.w||(o.b?22:0));used.add(n);const k=o.z/1000*U;s+=`q ${num(k)} 0 ${num(k*Math.tan((o.sl||0)*Math.PI/180))} ${num(k)} ${num(x*U)} ${Y(o.y)} cm /${n} Do Q\n`}x+=L[0]*o.z/1000}}
      else if(o.t==='p')s+=`q ${o.w?num(o.w*U)+' w 1 j '+(o.cap?1:0)+' J ':''}${o.d.map(([c,...a])=>c==='z'?'h':a.map((v,i)=>i%2?Y(v):num(v*U)).join(' ')+' '+c.toLowerCase()).join(' ')} ${o.w?'S':'f'} Q\n`;
      else if(o.t==='l')s+=`${num(o.w*U)} w ${num(o.x1*U)} ${Y(o.y)} m ${num(o.x2*U)} ${Y(o.y)} l S\n`;if(o.c)s+='Q\n'}}
    const[b,f]=await deflate(s),c=add([`<<${f}/Length ${b.length}>>`,b]);const res=[...names.values()].filter(v=>used.has(v[0])).map(v=>`/${v[0]} ${v[1]} 0 R`).join('');
    if(p.links)links.push([kids.length,p]);kids.push(add(`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${num(p.w*U)} ${num(p.h*U)}]/Contents ${c} 0 R/Resources<</XObject<<${res}>>>>>>`))}}
  const hexOf=s=>'FEFF'+[...Array(s.length)].map((_,i)=>s.charCodeAt(i).toString(16).padStart(4,'0')).join('').toUpperCase();
  for(const[k,p]of links){const A=p.links.filter(l=>kids[l.to]).map(l=>`<</Type/Annot/Subtype/Link/Border[0 0 0]/Rect[${num(l.x*U)} ${num((p.h-l.y-l.h)*U)} ${num((l.x+l.w)*U)} ${num((p.h-l.y)*U)}]/Dest[${kids[l.to]} 0 R/Fit]>>`).join('');objs[kids[k]-1]=objs[kids[k]-1].replace(/>>$/,`/Annots[${A}]>>`)}
  // the bookmarks: when the book has parts, the pieces stand folded under the part they belong to
  let ol='';if(marks.length){const root=objs.length+1,parts=marks.some(m=>m[2]),up=[],kid=marks.map(()=>[]),top=[];let cur=-1;marks.forEach((m,i)=>{if(m[2]||cur<0||!parts){if(m[2])cur=i;up.push(-1);top.push(i)}else{up.push(cur);kid[cur].push(i)}});
    const at=i=>`${root+1+i} 0 R`;add(`<</Type/Outlines/First ${at(top[0])}/Last ${at(top[top.length-1])}/Count ${top.length}>>`);
    marks.forEach(([t,k],i)=>{const f=up[i]<0?top:kid[up[i]],q=f.indexOf(i),c=kid[i];add(`<</Title<${hexOf(t)}>/Parent ${up[i]<0?root:root+1+up[i]} 0 R/Dest[${kids[k]} 0 R/Fit]${q?`/Prev ${at(f[q-1])}`:''}${q<f.length-1?`/Next ${at(f[q+1])}`:''}${c.length?`/First ${at(c[0])}/Last ${at(c[c.length-1])}/Count -${c.length}`:''}>>`)});ol=`/Outlines ${root} 0 R/PageMode/UseOutlines`}
  objs[0]=`<</Type/Catalog/Pages 2 0 R${ol}>>`;objs[1]=`<</Type/Pages/Count ${kids.length}/Kids[${kids.map(k=>k+' 0 R').join(' ')}]>>`;
  const info=add(`<</Title<${hexOf(title)}>/Producer(IsoTuner)>>`);
  const out=[];let len=0;const w=v=>{const b=typeof v==='string'?enc.encode(v):v;out.push(b);len+=b.length};const off=[];w('%PDF-1.5\n%\u00e2\u00e3\n');
  objs.forEach((o,i)=>{off.push(len);w(`${i+1} 0 obj\n`);if(Array.isArray(o)){w(o[0]+'\nstream\n');w(o[1]);w('\nendstream')}else w(o);w('\nendobj\n')});
  const x=len;w(`xref\n0 ${objs.length+1}\n0000000000 65535 f \n`+off.map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')+`trailer\n<</Size ${objs.length+1}/Root 1 0 R/Info ${info} 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(out,{type:'application/pdf'})}

/* ---------- a cover in the manner of the old manuscripts: a braided frame, a gate, the title within ---------- */
const COVERS={porf:['πορφύρα','#5b1a2a'],mple:['βαθύ μπλε','#1f3252'],prasino:['πράσινο','#23443a'],keram:['κεραμιδί','#77331f'],viol:['βιολετί','#43294f'],petrol:['πετρόλ','#1b4750'],kafe:['καστανό','#432f27'],melan:['μελανό','#272d3a']};
function coverPage(bk,W,H,back){
  const k=W/210,h=H/k,p={w:W,h:H,ops:[]},B=COVERS[bk.cv][1],I='#efe8da',S='#b9a88a',mix=(a,b,t)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-t)+parseInt(b.slice(i,i+2),16)*t).toString(16).padStart(2,'0')).join(''),L2=mix(B,I,.13);
  const add=(d,c,w,cap)=>p.ops.push({t:'p',c,w:w&&w*k,cap,d:d.map(([o,...a])=>[o,...a.map(v=>v*k)])}),poly=(P,z)=>[...P.map((q,i)=>[i?'L':'M',...q]),...(z?[['z']]:[])],rect=(x,y,w,h)=>poly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],1),
    circ=(x,y,r)=>{const c=.5523*r;return[['M',x+r,y],['C',x+r,y+c,x+c,y+r,x,y+r],['C',x-c,y+r,x-r,y+c,x-r,y],['C',x-r,y-c,x-c,y-r,x,y-r],['C',x+c,y-r,x+r,y-c,x+r,y],['z']]},
    txt=(s,y,z,ft,c,room=200)=>{while(textW(s,z,ft)>room&&z>3)z-=.1;p.ops.push({t:'x',s,x:(105-textW(s,z,ft)/2)*k,y:y*k,z:z*k,ft,c})},
    // a cross with widening arms
    cross=(x,y,r,c,low=1)=>{const a=r*.14,b=r*.42,q=r*low;add(poly([[x-a,y-a],[x-b,y-r],[x+b,y-r],[x+a,y-a],[x+r,y-b],[x+r,y+b],[x+a,y+a],[x+b,y+q],[x-b,y+q],[x-a,y+a],[x-r,y+b],[x-r,y-b]],1),c)},
    orn=(id,y,w,c,up)=>{const g=FACES.orn.L?.[id];if(!g)return;const b=inkBox(g[1]),z=w/(b[2]-b[0]);p.ops.push({t:'x',s:ornCh(id),x:(105-(b[0]+b[2])/2*z)*k,y:(y-(up?b[3]:b[1])*z)*k,z:z*1000*k,ft:'orn',c})},
    // two ribbons that go over and under each other along any line; at(t) gives the point and the way across it
    braid=(at,n,amp,bg,c=I,w=2.1)=>{const seg=(sg,a,b)=>{const P=[],N=Math.ceil((b-a)*12);for(let i=0;i<=N;i++){const t=a+(b-a)*i/N,[x,y,nx,ny]=at(t/n),d=sg*amp*Math.sin(t*Math.PI);P.push([x+nx*d,y+ny*d])}return poly(P)},rib=d=>{add(d,bg,w+1.5);add(d,c,w);add(d,bg,w*.42)};
      for(const sg of[1,-1])rib(seg(sg,0,n));for(let j=1;j<n;j++)rib(seg(j%2?1:-1,j-.36,j+.36));
      for(let j=0;j<n;j++){const[x,y]=at((j+.5)/n);cross(x,y,amp*.36,S)}},
    line=(x1,y1,x2,y2)=>{const l=Math.hypot(x2-x1,y2-y1),nx=-(y2-y1)/l,ny=(x2-x1)/l;return t=>[x1+(x2-x1)*t,y1+(y2-y1)*t,nx,ny]},frame=(x,y,w,h,s,c)=>add(rect(x,y,w,h),c,s);
  add(rect(-1,-1,212,h+2),B);
  // frame
  const m=16,a=4.1;frame(m-6.6,m-6.6,210-2*m+13.2,h-2*m+13.2,.55,I);frame(m+6.6,m+6.6,210-2*m-13.2,h-2*m-13.2,.55,I);frame(m+8,m+8,210-2*m-16,h-2*m-16,.25,S);
  const nx=Math.round((210-2*m-13)/9.2),ny=Math.round((h-2*m-13)/9.2);
  for(const y of[m,h-m])braid(line(m+6.6,y,210-m-6.6,y),nx,a,B);for(const x of[m,210-m])braid(line(x,m+6.6,x,h-m-6.6),ny,a,B);
  for(const x of[m,210-m])for(const y of[m,h-m]){add(rect(x-6.6,y-6.6,13.2,13.2),B);frame(x-6.6,y-6.6,13.2,13.2,.55,I);add(circ(x,y,4.9),I,.5);cross(x,y,3.9,I)}
  if(back){const y=h*.42,R=39,ring=t=>{const u=t*2*Math.PI;return[105+R*Math.cos(u),y+R*Math.sin(u),Math.cos(u),Math.sin(u)]};
    add(circ(105,y,R+7),L2);add(circ(105,y,R+7),I,.55);braid(ring,26,3.8,L2);add(circ(105,y,R-7),B);add(circ(105,y,R-7),I,.55);cross(105,y,21,I);
    [['ΙΣ',-1,-1],['ΧΣ',1,-1],['ΝΙ',-1,1],['ΚΑ',1,1]].forEach(([s,i,j])=>{const z=9,w=textW(s,z,'titloi');p.ops.push({t:'x',s,x:(105+i*15.5-w/2)*k,y:(y+j*15.5+3.2)*k,z:z*k,ft:'titloi',c:I})});
    orn('2',h*.66,70,S);txt('Ψάλατε τῷ Θεῷ ἡμῶν, ψάλατε,',h*.71,7.4,'',I,140);txt('ψάλατε τῷ Βασιλεῖ ἡμῶν, ψάλατε.',h*.71+10,7.4,'',I,140);txt('Ψαλμὸς ΜϚ΄',h*.71+20,4.6,'',S,140);return p}
  // the gate
  const x0=37,x1=173,t0=h*.255,b0=h*.845,cw=15,ax=105,r=(x1-x0)/2-cw,ay=t0+cw+r;
  add(rect(x0,t0,x1-x0,b0-t0),L2);
  const arch=(q,y)=>{const c=.5523*q;return[['M',ax-q,y],['L',ax-q,ay],['C',ax-q,ay-c,ax-c,ay-q,ax,ay-q],['C',ax+c,ay-q,ax+q,ay-c,ax+q,ay],['L',ax+q,y],['z']]};
  frame(x0,t0,x1-x0,b0-t0,.6,I);frame(x0+1.4,t0+1.4,x1-x0-2.8,b0-t0-2.8,.25,S);
  // the band of the arch and its columns, braided in one
  const yb=b0-9,len=yb-ay,arc=Math.PI*(r+cw/2),tot=2*len+arc,way=t=>{const s=t*tot,q=r+cw/2;if(s<len)return[ax-q,yb-s,1,0];if(s>len+arc)return[ax+q,ay+s-len-arc,-1,0];const u=(s-len)/q;return[ax-q*Math.cos(u),ay-q*Math.sin(u),Math.cos(u),Math.sin(u)]};
  const out=arch(r+cw-2.2,yb);add(out,mix(B,'#000000',.12));add(out,I,.45);braid(way,Math.round(tot/9.4),4,mix(B,'#000000',.12));
  add(arch(r+1.6,b0-1.7),I);add(arch(r+1.6,b0-1.7),B,.4);add(arch(r-.8,b0-4),S,.35);
  // capitals and bases
  for(const x of[x0+cw/2,x1-cw/2]){add(rect(x-6.4,yb-.5,12.8,2.3),I);add(rect(x-5.6,yb+2.8,11.2,1),S)}
  // the corners over the arch
  for(const x of[x0+13.5,x1-13.5]){const y=t0+13.5;add(circ(x,y,8.2),I,.55);add(circ(x,y,6.6),S,.3);cross(x,y,5.2,I)}
  orn('pag2',t0-.4,92,I,1);orn('pou1',b0+6,118,S);
  // what the book is
  const mark=bk.md&&NEUMES[bk.md],cy=ay-r*.52+(mark?0:9),room=2*r-12,T=(bk.title||'').split(/\s+/),two=T.length>1&&textW(bk.title,17,'titloi')>room,A=two?[T.slice(0,Math.ceil(T.length/2)).join(' '),T.slice(Math.ceil(T.length/2)).join(' ')]:[bk.title||''],R='#9c2020';
  cross(105,cy-3,7,R,1.35);let y=cy+(two?27:33);for(const s of A){txt(s,y,19,'titloi',B,room);y+=21}
  orn('2',y-10,62,R);y+=8;const U=(bk.sub||'').split(/\.\s+/).filter(Boolean);
  U.forEach((s,i)=>{const last=i&&i===U.length-1;if(last)y+=5;txt(s.replace(/\.$/,''),y,last?9.5:6.2,'',last?R:B,room);y+=last?12:9.5});
  const g=mark;if(!g)orn('v69',y+2,64,S);else{const b=inkBox(g[3]),z=Math.min(46/(b[2]-b[0]),20/(b[3]-b[1])),yy=(b0-4+y)/2-2;p.ops.push({t:'g',id:bk.md,x:(105-(b[0]+b[2])/2*z)*k,y:(yy-(b[1]+b[3])/2*z)*k,k:z*k,i:-1,c:B})}
  return p}
function partPage(p,d,W,H,bk){const k=W/210,c='#8c1c1c',mid=(s,y,z,ft,c)=>{while(textW(s,z,ft)>160&&z>3)z-=.1;p.ops.push({t:'x',s,x:(105-textW(s,z,ft)/2)*k,y:y*k,z:z*k,ft,c})},h=H/k,orn=(id,y,w,up)=>{const g=FACES.orn.L?.[id];if(!g)return;const b=inkBox(g[1]),z=w/(b[2]-b[0]);p.ops.push({t:'x',s:ornCh(id),x:(105-(b[0]+b[2])/2*z)*k,y:(y-(up?b[3]:b[1])*z)*k,z:z*1000*k,ft:'orn',c})};
  orn('pag2',h*.36,104,1);mid(d.title||'',h*.47,17,'titloi');if(d.sub)mid(d.sub,h*.47+13,6.4);const g=NEUMES[d.mode];if(g){const b=inkBox(g[3]),z=Math.min(60/(b[2]-b[0]),20/(b[3]-b[1]));p.ops.push({t:'g',id:d.mode,x:(105-(b[0]+b[2])/2*z)*k,y:(h*.58-(b[1]+b[3])/2*z)*k,k:z*k,i:-1,c})}orn('4',h*.66,70)}
/* ---------- books: many scores in one PDF, with a cover, contents and running heads ---------- */
async function makeBook(bk,docs,ref){
  // on paper a link says its page, so the book is set once to learn the pages and once more to write them
  if(!bk.tab&&!ref){let r=Object.fromEntries(docs.map(d=>[d.id,99])),B;for(let i=0;i<4;i++){B=await makeBook(bk,docs,r);if(JSON.stringify(B.place)===JSON.stringify(r))break;r=B.place}return B}
  const[W,H,mg]=PAPER[bk.paper]||PAPER.A4,segs=[],plainS={...DEF,sg:''},pageOf=()=>({w:W,h:H,ops:[]}),front=[],k=W/210,mid=(p,s,z,y)=>{while(textW(s,z)>W-2*mg&&z>3)z-=.2;p.ops.push({t:'x',s,x:W/2-textW(s,z)/2,y,z})};
  const byz=bk.cover&&COVERS[bk.cv];if(byz){front.push(coverPage(bk,W,H));if(!bk.tab)front.push(pageOf())}else if(bk.cover){const p=pageOf();mid(p,bk.title||'Χωρίς τίτλο',16*k,H*.4);p.ops.push({t:'l',x1:W/2-22*k,x2:W/2+22*k,y:H*.4+9*k,w:.25});if(bk.sub)mid(p,bk.sub,7*k,H*.4+20*k);front.push(p);if(bk.toc&&!bk.tab)front.push(pageOf())}
  // a foreword stands before the contents, without a number
  const fore=docs.filter(d=>d.set?.fr);docs=docs.filter(d=>!d.set?.fr);for(const d of fore){const L=layout({...d,set:{...d.set,paper:bk.paper||'A4',pn:'no',hd:''}},{});for(const q of L.pages)front.push({...pageOf(),more:[{ops:q.ops,S:L.S,NE:NEUMES}]});if(!bk.tab&&front.length%2)front.push(pageOf())}
  const Z=4.8*Math.max(.8,k),LH=Z*(docs.some(d=>d.set?.pt)?1.57:1.75),y1=mg+22*k,per=Math.max(1,Math.floor((H-mg-6-y1)/LH)),inP=docs.some(d=>d.set?.pt),inT=d=>inP?!!(d.set?.pt||d.set?.mt):!(bk.tab&&d.set?.nt),nT=bk.toc?Math.ceil(docs.filter(inT).length/per):0,T=[];for(let i=0;i<nT;i++){const p=pageOf();p.links=[];if(!i)mid(p,'Περιεχόμενα',9*k,mg+9*k);T.push(p);front.push(p)}
  if(!bk.tab&&front.length%2&&(bk.cover||nT))front.push(pageOf());
  segs.push({pages:front,S:plainS,NE:NEUMES});let n=front.length;const marks=[];
  const place={},toc=T.length?front.indexOf(T[0]):-1,num1=(p,d,i)=>{if(bk.tab&&toc>=0){const s='Περιεχόμενα',w=textW(s,3.8);p.ops.push({t:'x',s,x:mg,y:H-mg*.5,z:3.8,c:'#1c4f8f'});(p.links??=[]).push({x:mg-3,y:H-mg*.5-6,w:w+8,h:10,to:toc})}for(const a of p.at||[])place[a]??=n;const no=n+1,s=String(no),w=textW(s,3.6),odd=bk.tab||no%2;p.ops.push({t:'x',s,x:bk.pn==='m'?W/2-w/2:odd?W-mg-w:mg,y:H-mg*.5,z:3.6});if(bk.hd&&i)head(p,odd?(d.set?.cn||d.title||bk.title||''):(part||bk.title||d.title||''),W,mg,odd?'r':'l');n++};let last=null,part='';const seen=new Set;
  for(const d of docs){const list=inT(d)&&!(inP&&seen.has(d.id));seen.add(d.id);
    // a part of the book opens on a right-hand page of its own
    if(d.set?.pt){part=d.title||'';if(!bk.tab&&n%2){segs.push({pages:[pageOf()],S:plainS,NE:NEUMES});n++}const p=pageOf();if(list)marks.push([part,n,1]);place[d.id]??=n;partPage(p,d,W,H,bk);segs.push({pages:[p],S:plainS,NE:NEUMES});n++;last=null;continue}
    const zk=(+bk.z||100)/100,doc={...d,set:{...d.set,paper:bk.paper||'A4',pn:'no',hd:'',size:(d.set?.size||100)*zk,lyr:(d.set?.lyr||100)*zk}};
    // one after the other: a score begins under the last one, when there is room for its title and two lines at least
    let from=0;if(bk.fl&&last?.end&&!doc.set.np&&!(bk.tab&&doc.set.tp)){const y=last.end+9*k;if(H-mg-y>(d.items.length>40?62:44)*k)from=y}
    let L=layout(doc,from?{from,ref}:{ref});if(from&&!L.pages[0].ops.length){from=0;L=layout(doc,{ref})}
    const P=L.pages;if(from){const p=P.shift();(last.more??=[]).push({ops:p.ops,S:L.S,NE:NEUMES});if(p.to)(last.to??=[]).push(...p.to);last.end=p.end;for(const a of p.at||[])place[a]??=n-1;if(list)marks.push([d.set?.cn||d.title||'Χωρίς τίτλο',n-1]);place[d.id]??=n-1}else{if(list)marks.push([d.set?.cn||d.title||'Χωρίς τίτλο',n]);place[d.id]??=n}
    P.forEach((p,i)=>num1(p,d,i+(from?1:0)));if(P.length){segs.push({pages:P,S:L.S,NE:NEUMES});last=P[P.length-1]}}
  // words that lead to another score of the book
  for(const g of segs)for(const p of g.pages)for(const t of p.to||[])if(t.id in place)(p.links??=[]).push({x:t.x,y:t.y,w:t.w,h:t.h,to:place[t.id]});
  marks.forEach(([t,pg,pt],i)=>{const m0=inP&&!pt?mg+7*k:mg,w1=pt?14:0;const p=T[Math.floor(i/per)];if(!p)return;const y=y1+(i%per)*LH,s=String(pg+1),w=textW(s,Z);let z=t;const room=W-m0-mg-w-6;if(textW(z,Z)>room){while(z.length>4&&textW(z+'…',Z)>room)z=z.slice(0,-1).trimEnd();z+='…'}
    p.ops.push({t:'x',s:z,x:m0,y,z:Z,w:w1,c:pt?'#8c1c1c':undefined},{t:'x',s,x:W-mg-w,y,z:Z});const dw=textW('.',Z)*1.9;for(let x=W-mg-w-2-dw;x>m0+textW(z,Z)+2;x-=dw)p.ops.push({t:'x',s:'.',x,y,z:Z});p.links.push({x:mg,y:y-Z,w:W-2*mg,h:LH,to:pg})});
  if(byz){if(!bk.tab&&n%2===0){segs.push({pages:[pageOf()],S:plainS,NE:NEUMES});n++}segs.push({pages:[coverPage(bk,W,H,1)],S:plainS,NE:NEUMES});n++}
  return{blob:await writePDF(segs,bk.title||'Βιβλίο',marks),pages:n,place:Object.fromEntries(Object.entries(place).map(([k,v])=>[k,v+1]))}}

/* ---------- Greek syllables ---------- */
const plain=c=>c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ς/g,'σ');
const ONSET=new Set('βγ βδ βλ βρ γδ γκ γλ γν γρ δρ θλ θν θρ κλ κν κρ κτ μν μπ ντ πλ πν πρ πτ σβ σγ σθ σκ σλ σμ σν σπ στ σφ σχ τζ τμ τρ τσ φθ φλ φρ φχ χθ χλ χν χρ'.split(' '));
function syllables(word){const L=[...word],P=L.map(plain),isV=i=>'αεηιουω'.includes(P[i]),mk=(i,re)=>re.test(L[i].normalize('NFD')),nuc=[];
  for(let i=0;i<L.length;i++){if(!isV(i))continue;let j=i;if(i+1<L.length&&/^(αι|ει|οι|υι|ου|αυ|ευ|ηυ)$/.test(P[i]+P[i+1])&&!mk(i+1,/\u0308/)&&!mk(i,/[\u0300\u0301\u0342\u0313\u0314]/))j=i+1;nuc.push([i,j]);i=j}
  if(nuc.length<2)return[word];const cut=[0];
  for(let n=1;n<nuc.length;n++){const a=nuc[n-1][1]+1,b=nuc[n][0],k=[];for(let i=a;i<b;i++)if(/[α-ω]/.test(P[i]))k.push(i);let c;
    if(!k.length)c=b;else if(k.length===1)c=k[0];else c=ONSET.has(P[k[0]]+P[k[1]])?k[0]:k[1];cut.push(c)}
  return cut.map((c,i)=>L.slice(c,cut[i+1]).join(''))}
const splitText=t=>t.trim().split(/\s+/).filter(Boolean).flatMap(w=>/[-‐]/.test(w)?w.split(/[-‐]+/).filter(Boolean):syllables(w));
if(typeof module!=='undefined')module.exports={syllables,splitText,walk,signAt,noteName,layout,makePDF,MODES,STEPS,hint,lyrics};
