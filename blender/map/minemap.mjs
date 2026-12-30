import fs from 'fs'; const [,,src,out]=process.argv,g=JSON.parse(fs.readFileSync(src)),{W,H,C,x0,z0,s}=g;
const Q=3,w=Math.floor(W/Q),h=Math.floor(H/Q),c=C*Q; let b=new Float32Array(w*h);
const slots=[0,1,2,3,4,5,6,7].map(i=>[g.names['Slot_'+i][0],g.names['Slot_'+i][2],[3,4,6,7].includes(i)]);
for(let j=0;j<h;j++)for(let i=0;i<w;i++){let n=0;for(let q=0;q<Q;q++)for(let p=0;p<Q;p++)n+=s[(j*Q+q)*W+i*Q+p]>'0';let v=n>=5?1:0;const x=x0+(i+.5)*c,z=z0+(j+.5)*c;for(const[a,d,v2]of slots){const u=v2?z-d:x-a,t=v2?x-a:z-d;if(Math.abs(u)<4&&Math.abs(t)<3.6)v=Math.abs(t)<.62?1:0}b[j*w+i]=v}
// props standing on the floor leave holes: fill the small ones, drop stray specks
const flood=(val,max,to)=>{const seen=new Uint8Array(w*h);for(let k=0;k<w*h;k++)if(!seen[k]&&b[k]===val){const q=[k];seen[k]=1;for(let i=0;i<q.length;i++){const x=q[i]%w;for(const n of[x?q[i]-1:-1,x<w-1?q[i]+1:-1,q[i]-w,q[i]+w])if(n>=0&&n<w*h&&!seen[n]&&b[n]===val){seen[n]=1;q.push(n)}}if(q.length*c*c<max)for(const n of q)b[n]=to}};
flood(0,7,1);flood(1,3,0);
for(let p=0;p<3;p++){const o=b.slice();for(let j=1;j<h-1;j++)for(let i=1;i<w-1;i++){let n=0;for(let q=-1;q<2;q++)for(let r=-1;r<2;r++)n+=o[(j+q)*w+i+r];b[j*w+i]=n/9}}
const K=19,X=x=>(x+59.5)*K+10,Y=z=>(z+87)*K+20,B=(i,j)=>i<0||j<0||i>=w||j>=h?0:b[j*w+i],next=new Map(),T=.45;
for(let j=-1;j<h;j++)for(let i=-1;i<w;i++){const v=[B(i,j),B(i+1,j),B(i+1,j+1),B(i,j+1)],m=v.reduce((a,q,n)=>a|(q>T)<<n,0);if(!m||m===15)continue;
 const P=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]],e=n=>{const a=P[n],d=P[(n+1)%4],t=(T-v[n])/(v[(n+1)%4]-v[n]);return[a[0]+(d[0]-a[0])*t,a[1]+(d[1]-a[1])*t]},id=n=>n===0?`h${i},${j}`:n===1?`v${i+1},${j}`:n===2?`h${i},${j+1}`:`v${i},${j}`;
 for(let n=0;n<4;n++)if(!(m>>n&1)&&m>>((n+1)%4)&1){let k=(n+1)%4;while(m>>((k+1)%4)&1)k=(k+1)%4;next.set(id(n),{p:e(n),to:id(k)})}}
let d='';while(next.size){const k0=next.keys().next().value;let k=k0,pts=[];while(next.has(k)){const q=next.get(k);next.delete(k);pts.push(q.p);k=q.to}if(pts.length<12)continue;d+='M'+pts.filter((_,i)=>i%2===0).map(([i,j])=>X(x0+(i+.5)*c).toFixed(1)+' '+Y(z0+(j+.5)*c).toFixed(1)).join('L')+'Z'}
const t=(x,z,s,o={})=>s.split('|').map((l,i)=>`<text x="${X(x).toFixed(0)}" y="${(Y(z)+i*(o.f||23)*1.12).toFixed(0)}" text-anchor="${o.a||'middle'}" font-size="${o.f||23}" class="${o.c||''}">${l}</text>`).join('');
const dot=(x,z,k='')=>`<circle cx="${X(x)}" cy="${Y(z)}" r="7" class="dot ${k}"/>`,line=(...p)=>`<path class="lead" d="M${p.map(([x,z])=>X(x)+' '+Y(z)).join('L')}"/>`;
const bar=(x,z,v)=>`<rect x="${X(x)-(v?5:22)}" y="${Y(z)-(v?22:5)}" width="${v?10:44}" height="${v?44:10}" class="shut"/>`;
const rooms=slots.map(([x,z,v],i)=>{const a=v?5.3:8,e=v?8:5.3;return`<rect x="${X(x-a/2)}" y="${Y(z-e/2)}" width="${a*K}" height="${e*K}" rx="16" class="room"/>`+t(x,z-.25,'Random',{c:'r'})+t(x,z+1.35,'ACEBHDFG'[i],{c:'r',f:36})}).join('');
const VW=1500,VH=1790,[sx,,sz]=g.names.SunHit;
const svg=`<svg viewBox="0 0 ${VW} ${VH}" width="${VW}" height="${VH}" xmlns="http://www.w3.org/2000/svg"><defs><pattern id="ht" width="11" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="11" height="11" fill="#f3ead8"/><path d="M0 0V11" stroke="#b4362a" stroke-opacity=".3" stroke-width="3"/></pattern>
<filter id="pp" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .009" numOctaves="5" seed="8"/><feColorMatrix values="0 0 0 0 .42  0 0 0 0 .33  0 0 0 0 .20  .9 0 0 0 -.30"/></filter></defs>
<rect width="100%" height="100%" fill="#ddd2bb"/><rect width="100%" height="100%" filter="url(#pp)" opacity=".55"/>
<path d="${d}" fill="#f6efdf" stroke="#25201a" stroke-width="4" stroke-linejoin="round" fill-rule="evenodd"/>${rooms}
${dot(sx,sz-.6,'end')}${t(-3.2,1.6,'Start: cave-in and|daylight shaft',{a:'end',c:'b'})}${line([-2.9,1.4],[-.5,3.1])}
${t(2.6,-8,'First tunnel',{a:'start'})}${t(-5.6,-22,'Dead end',{f:20,c:'i'})}
${t(5.6,-24.6,'Crawl',{a:'start'})}${t(8.4,-35.8,'Chain|chamber')}
${line([12.4,-43.9],[10.6,-43.9])}<path class="x" d="M${X(10)-9} ${Y(-43.9)-9}l18 18m0-18l-18 18"/>${t(12.6,-43.6,'Caved|in',{a:'start',f:20,c:'i'})}
${t(12,-51.6,'Machinery|chamber')}${dot(11.2,-58.6,'end')}${t(10.2,-62.6,'End: shaft cage',{c:'b'})}${line([10.6,-62.2],[11.1,-59.1])}
${dot(-17.1,-42.6)}${line([-20,-42.6],[-17.6,-42.6])}${t(-20.3,-42.9,'Fork, with|graffiti wall',{a:'end'})}
${t(-15.2,-32.6,'Dead end',{f:20,c:'i'})}${dot(-55.45,-48.75)}${line([-55,-48.9],[-53.4,-49.4])}${t(-53.1,-49.5,"Casey's phone|and red stain",{a:'start'})}
${bar(-24.5,-36.5,1)}${bar(-14.4,-50.2,0)}
${dot(-15.71,-67)}${line([-15.3,-67.5],[-14.2,-69.6])}${t(-13.9,-71.6,'Body in|the wall')}
${t(-30.2,-42.6,'',{})}${t(-26.6,-57.4,'Long|way',{c:'i'})}${t(-10.6,-48.2,'Short|way',{c:'i'})}
${t(-19.2,-84.6,'Dead end',{f:20,c:'i'})}${t(-7.9,-84.6,'Dead end',{f:20,c:'i'})}
<g transform="translate(70 1130)"><text font-size="64" class="b" y="0">PATIENT ANNIE</text><text font-size="25" y="42">Sawatch Range, Colorado. Est. 1879</text>
<rect x="0" y="92" width="62" height="42" rx="9" class="room"/><text x="80" y="121" font-size="25" class="r">Random: one of these, new every game</text>
${['Scattered bones','Red mud, with a body\'s shape','Props in a tall stope','Rails over a flooded pit','Track over a gap','Miners\' changing room','The larder','Cart graveyard'].map((l,i)=>`<text x="80" y="${163+i*33}" font-size="25">${l}</text>`).join('')}
<rect x="26" y="424" width="10" height="44" class="shut"/><text x="80" y="442" font-size="22">Closes for good behind you: only the</text><text x="80" y="467" font-size="22">first of B or C you enter from the fork</text>
<path d="M0 ${510}v14h${K*20}v-14M${K*10} 524v-9" fill="none" stroke="#25201a" stroke-width="3"/><text x="0" y="555" font-size="22">0</text><text x="${K*10}" y="555" font-size="22" text-anchor="middle">10</text><text x="${K*20}" y="555" font-size="22" text-anchor="middle">20 metres</text></g></svg>`;
fs.writeFileSync(out,`<!DOCTYPE html><meta charset="utf-8"><title>Patient Annie mine map</title><style>html,body{margin:0;background:#ddd2bb}svg{display:block;max-width:100%;height:auto}text{font-family:"Courier New",Courier,monospace;font-weight:700;fill:#25201a}.b{font-weight:700}.r{fill:#9c2219}.i{font-style:italic;fill:#5a4c3a}.room{fill:url(#ht);stroke:#9c2219;stroke-width:3.5;stroke-dasharray:12 7}.dot{fill:#25201a}.end{fill:#9c2219}.lead{stroke:#25201a;stroke-width:2;fill:none}.shut{fill:#9c2219}.x{stroke:#9c2219;stroke-width:5}</style>${svg}`);
