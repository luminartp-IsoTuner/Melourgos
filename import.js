'use strict';
/* reads a PDF whose music is written with characters and turns it into scores */
const loadPdfJs=()=>window.pdfjsLib?Promise.resolve():new Promise((r,j)=>{const s=document.createElement('script');s.src='pdf.min.js';s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc='pdf.worker.min.js';r()};s.onerror=j;document.head.append(s)});
/* the same font is written in many ways: «BZ Byzantina», «BZByzantina-Regular», «BZ Byzantina,Bold» */
const fontName=n=>{n=n.replace(/^[A-Z]{6}\+/,'').replace(/#20/g,' ');const k=n.replace(/[,-](Regular|Normal|Bold|Italic|BoldItalic|Roman|Medium)+(MT)?$/i,'').replace(/[\s_-]/g,''),m=Object.keys(SYMKEYS).find(q=>q.toLowerCase()===k.toLowerCase());if(m)return m;
  // font families that share one layout of keys
  const t=k.match(/^(?:BZ|MK|DP(?:NR|NeaRomi)?|DL|CCS|VP|Stathis(?:Series)?)(?:New)?(Byzantin[ae]|Fthores|Loipa|Ison)2?$/i);if(t)return{b:'BZByzantina',f:'BZFthores',l:'BZLoipa',i:'BZIson'}[t[1][0].toLowerCase()];if(/^(?:BZ|DP(?:NR)?|DL|CCS|Stathis)Xronos/i.test(k))return'MKXronos';return/^MK$/i.test(k)?'MK2015':/^MK(2015|Xronos)/i.test(k)?k:n};
/* the character code behind a letter: old PDFs give the symbols as letters of Windows-1252 or 1253 */
const CP={};for(const[e,a,b]of[['windows-1253',0x80,0xff],['windows-1252',0x80,0x9f]])try{const d=new TextDecoder(e);for(let i=a;i<=b;i++){const c=d.decode(new Uint8Array([i])).codePointAt(0);if(c>255&&c!==0xfffd)CP[c]=i}}catch{}
const codeOf=(u,one,raw)=>{const o=u.codePointAt(0)||32;if(o>=0xf000&&o<=0xf0ff)return o&255;if(one&&raw>127&&raw<256)return raw;if(o<256)return o;if(one&&raw>0&&raw<256)return raw;return CP[o]??(o&255)};
/** every character of a page with its font, size and place (y grows downwards) */
async function pageChars(page){const ol=await page.getOperatorList(),O=pdfjsLib.OPS,out=[],H=page.view[3],X0=page.view[0];
  const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
  let s={m:[1,0,0,1,0,0],f:null,z:1,cs:0,ws:0,hs:1,ld:0,rise:0,fm:null,co:'#000000',tr:0},st=[],tm=[1,0,0,1,0,0],lm=tm;
  const move=(x,y)=>{lm=mul(lm,[1,0,0,1,x,y]);tm=lm},font=id=>{const o=page.commonObjs.has(id)?page.commonObjs.get(id):page.objs.has(id)?page.objs.get(id):null;return{one:o&&o.composite===false,n:fontName(o?.name||''),fm:o?.fontMatrix||[.001,0,0,.001,0,0],v:o?.vertical}};
  for(let i=0;i<ol.fnArray.length;i++){const a=ol.argsArray[i];switch(ol.fnArray[i]){
    case O.save:st.push({...s});break;case O.restore:if(st.length)s=st.pop();break;case O.transform:s.m=mul(s.m,a);break;
    case O.paintFormXObjectBegin:st.push({...s});if(a[0])s.m=mul(s.m,a[0]);break;case O.paintFormXObjectEnd:if(st.length)s=st.pop();break;
    case O.setFillRGBColor:s.co=typeof a[0]==='string'?a[0]:'#'+[a[0],a[1],a[2]].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');break;case O.setTextRenderingMode:s.tr=a[0];break;
    case O.beginText:tm=lm=[1,0,0,1,0,0];break;case O.setFont:s.f=font(a[0]);s.z=a[1];break;case O.setCharSpacing:s.cs=a[0];break;case O.setWordSpacing:s.ws=a[0];break;case O.setHScale:s.hs=a[0]/100;break;case O.setLeading:s.ld=-a[0];break;case O.setLeadingMoveText:s.ld=a[1];move(a[0],a[1]);break;
    case O.setTextRise:s.rise=a[0];break;case O.moveText:move(a[0],a[1]);break;case O.setTextMatrix:tm=lm=a.length===1?a[0]:a;break;case O.nextLine:move(0,s.ld);break;
    case O.showText:{if(!s.f)break;for(const g of a[0]){if(typeof g==='number'){tm=mul(tm,[1,0,0,1,-g/1000*s.z*s.hs,0]);continue}if(!g)continue;const w=(g.width*s.f.fm[0]*s.z+s.cs+(g.isSpace?s.ws:0))*s.hs,q=mul(s.m,mul(tm,[1,0,0,1,0,s.rise])),k=Math.hypot(q[0],q[1]);
      out.push({co:s.co,tr:s.tr,f:s.f.n,u:g.unicode||'',b:codeOf(g.unicode||'',s.f.one,g.originalCharCode),x:q[4]-X0,y:H-q[5],w:g.width*s.f.fm[0]*s.z*k*s.hs,z:Math.abs(s.z)*k});tm=mul(tm,[1,0,0,1,w,0])}}}}
  /* a letter with a shadow is printed twice, the shadow first; leftovers of size 1, white or hidden letters are not music */
  const seen=new Map,key=(c,a,b)=>c.f+'|'+c.u+'|'+(Math.round(c.x/3)+a)+'|'+(Math.round(c.y/3)+b),keep=[];
  for(let i=out.length-1;i>=0;i--){const c=out[i];if(c.z<4||c.tr===3||(c.co==='#ffffff'&&c.f!=='MK2015'))continue;let dup=false;const T=Math.max(2.4,c.z*.08),R=Math.ceil(T/3);for(let a=-R;a<=R&&!dup;a++)for(let b=-R;b<=R;b++)if((seen.get(key(c,a,b))||[]).some(q=>Math.abs(q.x-c.x)<T&&Math.abs(q.y-c.y)<T)){dup=true;break}if(dup)continue;c.i=i;const k=key(c,0,0);seen.has(k)?seen.get(k).push(c):seen.set(k,[c]);keep.push(c)}
  out.length=0;for(const c of keep.reverse())out.push(c);
  out.img=ol.fnArray.some(f=>f===O.paintImageXObject||f===O.paintImageMaskXObject||f===O.paintInlineImageXObject||f===O.paintJpegXObject);return out}
const HEADMODE=c=>{const h=(...k)=>k.some(q=>c.includes(q));if(h('28','35'))return h('7d')?'vz':'vg';if(h('25'))return'leg';
  if(h('7e')||(h('76')&&h('60')))return h('36','34','24')?'p4':h('37','31','21')?'p1':h('38','32','40','2a','5f','3d')?(h('5d','3d')?'p2v':'p2'):null;
  if(h('29'))return'm3n';if(h('2a','32','40')||(h('38')&&h('30')))return h('5d','3d')?'m2v':'m2';if(h('39','33','23'))return'm3';if(h('37','26','31','21'))return h('7b')?'m1k':'m1';
  if(h('36','5e','34','24'))return h('5b')?'m4pa':h('5d')?'m4':'m4p';return null};
const SYMTEMPO={'46':'t3','66':'t3','4a':'t6','6a':'t6','4c':'t5','6c':'t5','64':'t2'};
// characters that stand for a pair of letters or a sign: ου, στ, γορθμικόν, πελαστικόν
const PAIRCH={u:'ου',s:'στ',z:'\ue280',n:'\ue281'};
function readPage(C,unk){const has=(o,c)=>Array.isArray(o)?o.includes(c):!!o&&c in o,K=g=>SYMKEYS[g.f],quant=g=>has(K(g).Q,g.c)&&K(g).Q[g.c]!=='KENTIMA',sig=[],text=[],spec=[],tempo=[];
  const tint=(k,c)=>{const T=(unk.col??={})[k]??={};T[c]=(T[c]||0)+1};
  /* 1. signs, and the syllable of every group: the invisible «_» closes a group */
  let grp={s:[],l:[]},marks=0;const end=()=>{const Qs=grp.s.filter(quant);if(Qs.length){const at=new Map(Qs.map(q=>[q,[]])),L=grp.l.filter(c=>c.y==null||(c.z>=22&&Math.abs(c.y-Qs[0].y)<c.z*.8)||(c.z<22&&Qs.some(q=>Math.abs(c.y-q.y)<Math.max(14,c.z*1.9))));let last=Qs[0];
      // two signs before one closing: every letter goes to the sign over it
      for(const c of L){if(c.z>=22){at.get(Qs[0]).push(c);continue}if(Qs.length>1&&c.x!=null&&!c.with){const run=[c];for(const d of L.slice(L.indexOf(c)+1)){const e=run[run.length-1];if(d.x==null||d.z>=22||d.x-(e.x+(e.w||0))>c.z*.22)break;d.with=1;run.push(d)}const m=(c.x+run[run.length-1].x+(run[run.length-1].w||0))/2;last=Qs.reduce((a,b)=>Math.abs((b.x0+b.x1)/2-m)<Math.abs((a.x0+a.x1)/2-m)?b:a)}at.get(last).push(c)}
      for(const[q,l]of at){const t=l.map(c=>c.u.trim()).join('').replace(/^ς(?=\p{L})/u,'στ');if(t)q.ly=((q.ly||'')+t).replace(/[αβ][΄'’´ʹ]?χορ[όο]ς|χορ[όο]ς/u,'');const big=l.find(c=>c.z>=22);if(big){q.ini=1;tint('ca',big.co)}}}
    grp={s:[],l:[]}};
  // the last group of a line may be left open: the next line never belongs to it
  for(const c of C){if(c.u.trim()&&c.z>5){const g=grp.s.find(quant);if(g&&c.y-g.y>36)end()}const o=c.u.codePointAt(0)||32;if(c.f==='MK2015'){if(c.u.includes('_')){marks++;end()}else if(PAIRCH[c.u]){const u=PAIRCH[c.u];grp.l.push({...c,u});spec.push({...c,u})}continue}
    if(c.f.startsWith('MKXronos')){const t=SYMTEMPO[(o&255).toString(16)];if(t)tempo.push({id:t,x:c.x+SYMDX(c),y:c.y});continue}
    if(SYMKEYS[c.f]){if(o===32||c.b===32)continue;const h=c.b.toString(16).padStart(2,'0'),b=SYMINK[c.f]?.[h]||[0,0],g={f:c.f,c:h,y:c.y,x0:c.x+b[0]*c.z,x1:c.x+b[1]*c.z};g.co=c.co;sig.push(g);grp.s.push(g);continue}
    if(!c.u.trim())continue;if(/^MK/.test(c.f)){unk.n++;continue}text.push(c);if(c.z>=9.5&&/\p{L}|[,.;·:!’']/u.test(c.u))grp.l.push(c)}
  end();
  /* 2. lines of music */
  const Q=sig.filter(quant).sort((a,b)=>a.y-b.y),ys=[];for(const g of Q){const l=ys[ys.length-1];if(!l||g.y-l[l.length-1]>14)ys.push([g.y]);else l.push(g.y)}
  const L=ys.map(v=>v.reduce((a,b)=>a+b)/v.length);if(!L.length)return{lines:[],heads:[],text};
  // a martyria that did not fit stands alone on a line of its own
  const isM=g=>['L','S','dots','prime'].some(k=>has(K(g)[k],g.c));{const hd=sig.filter(g=>has(K(g).head,g.c)).map(g=>g.y),al=[];for(const g of sig)if(has(K(g).L,g.c)&&L.every(y=>Math.abs(y-g.y)>24)&&hd.every(y=>Math.abs(y-g.y)>16)&&al.every(y=>Math.abs(y-g.y)>12))al.push(g.y-2);if(al.length){L.push(...al);L.sort((a,b)=>a-b)}}
  const ln=y=>L.reduce((b,v,i)=>Math.abs(v-y)<Math.abs(L[b]-y)?i:b,0),I=L.map(()=>[]);
  for(const g of Q){const A=K(g).Q[g.c].split('+'),P=K(g).plus?.[g.c],w=(g.x1-g.x0)/A.length;A.forEach((n,i)=>{const x0=g.x0+w*i,x1=x0+w;I[ln(g.y)].push({k:'n',g:n,ly:i?undefined:g.ly,ini:i?undefined:g.ini,x0,x1,c:(x0+x1)/2,...(i?{}:P),...(P?.o?{ox:(x0+x1)/2,gp:'u'}:{})})})}
  /* 3. martyries */
  L.forEach((y,i)=>{let m=null;for(const g of sig.filter(g=>isM(g)&&ln(g.y)===i&&Math.abs(y-g.y)<20).sort((a,b)=>a.x0-b.x0)){if(m&&g.x0-m.x1<5)m.x1=Math.max(m.x1,g.x1);else I[i].push(m={k:'m',q:{},x0:g.x0,x1:g.x1});const k=K(g);if(has(k.L,g.c))m.q.p=k.L[g.c];if(has(k.S,g.c))m.q.s=k.S[g.c];if(has(k.dots,g.c))m.q.d=1;if(has(k.prime,g.c))m.q.r=1}
    I[i]=I[i].filter(e=>{if(e.k!=='m')return true;const q=e.q;delete e.q;e.c=(e.x0+e.x1)/2;if(q.p==null)return false;if(q.s)e.s=q.d?({D:'DD',A:'AD',HP:'SD'}[q.s]||q.s):q.s;e.p=q.p+(q.r&&q.p<6?7:0);return true})});
  /* 4. everything small goes to the sign on which it is printed */
  const near=(A,x)=>!A.length?{}:A.reduce((b,e)=>{const d=e=>[Math.max(0,e.x0-x,x-e.x1),Math.abs(e.c-x)],p=d(b),q=d(e);return q[0]<p[0]||(q[0]===p[0]&&q[1]<p[1])?e:b});
  const heads=[];
  for(const g of sig){const k=K(g),c=g.c,i=ln(g.y),cx=(g.x0+g.x1)/2;if(Math.abs(L[i]-g.y)<20&&!(g.f==='BZIson'&&has(k.head,c)))tint(isM(g)?'cm':has(k.f,c)||has(k.a,c)?'cf':has(k.iso,c)?'ci':has(k.o,c)?'co':has(k.x,c)?'cx':'none',g.co);else if(has(k.head,c))tint('ch',g.co);if(has(k.head,c)&&!(c==='76'&&Math.abs(L[i]-g.y)<20)){let h=heads.find(h=>Math.abs(h.y-g.y)<12);if(!h)heads.push(h={y:g.y,c:[]});h.c.push(c);continue}
    if(Math.abs(L[i]-g.y)>20)continue;const N=I[i].filter(e=>e.k==='n');
    if(has(k.bar,c)){I[i].push({k:'bar',id:k.bar[c],c:cx});continue}if(c==='27'&&g.f==='BZFthores'){I[i].push({k:'rest',id:'stavros',c:cx});continue}if(has(k.rest,c)){I[i].push({k:'rest',id:k.rest[c],c:k.rest[c]==='breath'?g.x0+6:cx});continue}
    if(has(k.v,c)){const r=N.filter(e=>e.x0>=g.x0);if(r.length)r.reduce((a,b)=>b.x0<a.x0?b:a).v=1;continue}
    if(has(k.Q,c)&&k.Q[c]==='KENTIMA'&&N.length){const e=N.reduce((a,b)=>Math.abs(b.x1-g.x0)<Math.abs(a.x1-g.x0)?b:a);e.g={oligon:'oligonKentimaMiddle',oligonKentimataAbove:'oligonKentimaMiddleKentimata',oligonYpsiliLeftKentimata:'oligonYpsiliLeftKentimataKentima'}[e.g]||e.g;continue}
    let hit=has(k.Q,c)||isM(g);
    for(const a of'xdtoasf'){if(!has(k[a],c))continue;hit=true;const v=k[a][c],e=v==='heteron'?near(N,g.x0+2):a==='f'?near(I[i].filter(z=>z.k==='n'||z.k==='m'),cx):(v==='omalon'||v==='antikenoma')&&c!=='7a'?near(N,g.x0+4):near(N,cx);if(a==='o'&&e.o&&TWO.test(e.g)){if(cx>e.ox)e.o2=v;else{e.o2=e.o;e.o=v}e.gp='u';continue}if(a==='o')e.ox=cx;e[a]=v;if(v==='omalon')e.xp=(g.x0+g.x1)/2>e.x1-(e.x1-e.x0)*.18?'n':'c';
      if(a==='o')e.gp=has(k.down,c)?'d':'u';if(a==='t')e.tp=c==='49'||c==='91'?'d':'u';if(a==='f'&&e.k==='n'&&has(k.fdown,c))e.fp='d';if(a==='a'&&has(k.adown,c))e.ap='d'}
    if(has(k.r,c)){const e=near(N,cx);if(has(k.n3,c)&&e.o)e.n3=1;else e.r=k.r[c];hit=true}
    if(c==='76'&&k.iso){near(N,cx).iso='Π';hit=true}
    if(has(k.iso,c)){near(N,cx).iso=k.iso[c].replace('α','Μ');hit=true}
    if(has(k.yfen,c)){near(N,g.x0+3).y=k.yfen[c];hit=true}
    if(!hit&&!(g.f==='BZFthores'&&c==='36'))unk.n++}
  for(const t of tempo){const i=ln(t.y);if(Math.abs(L[i]-t.y)<20)I[i].push({k:'tp',id:t.id,c:t.x});else{const h=heads.find(h=>Math.abs(h.y-t.y)<14);if(h)h.t=t.id}}
  /* no groups in this PDF: syllables by place */
  if(!marks)for(const l of I)for(const e of l)delete e.ly;
  if(!marks||!Q.some(g=>g.ly))L.forEach((y,i)=>{const N=I[i].filter(e=>e.k==='n');let w=null;const W=[];for(const t of text.concat(spec).filter(t=>t.z>=9&&t.y-y>2&&t.y-y<t.z*2.4).sort((a,b)=>a.x-b.x)){if(w&&t.x-w.x1<t.z*.12){w.s+=t.u;w.x1=t.x+t.w}else W.push(w={s:t.u,x0:t.x,x1:t.x+t.w})}for(const v of W){const e=near(N,(v.x0+v.x1)/2);e.ly=(e.ly||'')+v.s}});
  return{lines:I.map((v,i)=>({y:L[i],items:v.sort((a,b)=>a.c-b.c)})),heads:heads.filter(h=>HEADMODE(h.c)),text}}
const SYMDX=c=>-c.z*.1;
async function importPDF(buf,tick){await loadPdfJs();const pdf=await pdfjsLib.getDocument({data:buf,isEvalSupported:false,disableFontFace:true,useSystemFonts:false}).promise,unk={n:0},fonts=new Set,docs=[];let chars=0,cur=null,poem=[],img=0,known=0;
  const strip=e=>{const o={};for(const k of['k','r','n3','g','ly','p','s','id','x','d','t','tp','o','o2','gp','a','ap','f','fp','v','iso','y','xp','big'])if(e[k]!=null&&e[k]!=='')o[k]=e[k];return o};
  const start=(pg,mode,t,sub,big)=>{cur={page:pg,doc:{title:big||poemTitle(poem),sub:sub||'',mode:mode||'',tempo:t||'',set:{sg:'typo'},items:[]}};docs.push(cur);poem=[]};
  for(let i=1;i<=pdf.numPages;i++){if(tick?.(i,pdf.numPages))return null;const page=await pdf.getPage(i),C=await pageChars(page);page.cleanup();chars+=C.length;for(const c of C)if(c.f)fonts.add(c.f);
    if(C.img)img++;if(C.some(c=>SYMKEYS[c.f]))known++;if(i>=12&&!known&&img>=i-2){await pdf.destroy();return{docs:[],chars,scan:true,fonts:[],unknown:0}}const P=readPage(C,unk),hs=[...P.heads].sort((a,b)=>a.y-b.y);
    const large=lineWords(P.text.filter(c=>c.z>=15.5&&c.z<60)).filter(w=>/\p{L}{3}/u.test(w.s)),top=y=>large.filter(w=>w.y<y+4&&y-w.y<190).sort((a,b)=>b.y-a.y)[0]?.s.slice(0,110)||'';
    const words=lineWords(P.text.filter(c=>c.z>=10.5&&c.z<15.5)),small=lineWords(P.text.filter(c=>c.z<10.5&&c.z>5)),LY=P.lines.map(l=>l.y),music=y=>LY.some(l=>y-l>-26&&y-l<11);
    const ev=[...P.lines.map(l=>({y:l.y,l})),...hs.map(h=>({y:h.y,h})),...words.filter(w=>!music(w.y)).map(w=>({y:w.y,w}))].sort((a,b)=>a.y-b.y);
    for(const e of ev){if(e.w){poem.push(e.w.s);if(poem.length>40)poem.shift()}
      else if(e.h){const s=small.filter(w=>Math.abs(w.y-e.h.y)<70).sort((a,b)=>a.y-b.y)[0];start(i,HEADMODE(e.h.c),e.h.t,s?.s.length<60?s.s:'',top(e.h.y))}
      else{if(!cur)start(i,'','','',top(e.l.y));let n=0;for(const it of e.l.items){if(it.ini&&cur.doc.items.length&&!n)cur.doc.items.push({k:'br'});n++;if(it.ini){it.big=1;cur.doc.set.ini='titloi'}cur.doc.items.push(strip(it))}poem=[]}}
    if(i%4===0)await new Promise(r=>setTimeout(r))}
  await pdf.destroy();
  for(const d of docs){const S=d.doc.items;d.n=S.filter(e=>e.k==='n').length;
    /* the martyries printed in the book test the reading; octave of each one: the nearest to the running note */
    // a consonant left behind goes to its vowel: ορ|ω is ο|ρω (ν and ς may close a syllable)
    {const Y=S.filter(e=>e.ly);for(let i=0;i<Y.length-1;i++){const m=plain(Y[i].ly).match(/[αεηιουω]([βγδζθκλμξπρτφχψ])$/);if(m&&/^[αεηιουω]/.test(plain(Y[i+1].ly))){Y[i+1].ly=Y[i].ly.slice(-1)+Y[i+1].ly;Y[i].ly=Y[i].ly.slice(0,-1)}}}
    if(!d.doc.mode){let q=0;for(const e of S){if(e.k==='n')for(const v of STEPS[e.g])q+=v;else if(e.k==='m'){d.doc.p0=mod(e.p-q,7);break}}}
    let p=modeOf(d.doc).p,run=true;d.ok=d.all=0;for(const e of S){if(e.k==='n'){for(const v of STEPS[e.g])p+=v;if(e.iso==='ζ'&&p>=4)e.iso='Ζ'}else if(e.k==='m'){const near=e.p+7*Math.round((p-e.p)/7);if(run){d.all++;if(mod(p-e.p,7)===0)d.ok++}if(Math.abs(near-p)<=3)e.p=near;p=e.p;run=true}}
    for(const k in unk.col||{}){const T=Object.entries(unk.col[k]).sort((a,b)=>b[1]-a[1]);if(k in DEF&&T[0][0]!=='#000000'&&/^#[0-9a-f]{6}$/i.test(T[0][0]))d.doc.set[k]=T[0][0]}
    if(!d.doc.title)d.doc.title=joinSyl(S.filter(e=>e.ly).slice(0,14).map(e=>e.ly))}
  return{docs:docs.filter(d=>d.n>0),chars,scan:!known&&img>=pdf.numPages*.8,fonts:[...fonts].sort(),unknown:unk.n}}
function lineWords(T){const L=[];for(const c of[...T].sort((a,b)=>a.y-b.y||a.x-b.x)){let l=L.find(l=>Math.abs(l.y-c.y)<3);if(!l)L.push(l={y:c.y,c:[]});l.c.push(c)}
  return L.map(l=>{l.c.sort((a,b)=>a.x-b.x);let s='',x=null;for(const c of l.c){if(x!=null&&c.x-x>c.z*.14)s+=' ';s+=c.u;x=c.x+c.w}return{y:l.y,s:s.replace(/\s+/g,' ').trim()}})}
function poemTitle(p){let s=p.join(' ').replace(/[.…]{4,}\s*\d*/g,' ').replace(/\s+/g,' ');const m=[...s.matchAll(/[ἮἦΉήΗη]χος\s+(πλ(άγιος)?\s*\.?\s*(τοῦ\s*)?)?(βαρὺς|[αβγδ]\s?[΄'’´ʹ]?)/gu)].pop();if(m)s=s.slice(m.index+m[0].length);
  const w=s.trim().split(' ').filter(x=>/\p{L}/u.test(x)).slice(0,5).join(' ');return w.replace(/[,.;·:]\s.*$/u,'').replace(/[,.;·:]$/u,'').slice(0,70)}
function joinSyl(a){let s='';for(const v of a){const q=bareText(v);if(s&&/^[αεηιουω]+/.test(q)&&s.endsWith(q[0]))s+=q.slice(/^(αι|ει|οι|ου|υι)/.test(q)?2:1);else s+=q}return s.slice(0,40)}
