{
const $=id=>document.getElementById(id);
const svg=$('net'),NS='http://www.w3.org/2000/svg';
const mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);(p||svg).appendChild(e);return e};
const inp=['Python','PyTorch','GCP','LLMs','SQL'],out=['Agents','RAG search','MCP tools'];
const xs=[110,250,390,500],cnt=[inp.length,6,6,out.length];
const L=cnt.map((n,i)=>Array.from({length:n},(_,j)=>({x:xs[i],y:50+(j+.5)*(340/n)})));
const seed=[.9,.3,.6,.15,.8,.45,.7,.25,.55,.95,.35,.65];let si=0;const rnd=()=>seed[si++%seed.length];
const eg=mk('g',{}),E=[];
for(let i=0;i<3;i++)for(const a of L[i])for(const b of L[i+1]){const w=rnd();E.push({a,b,w});mk('line',{x1:a.x,y1:a.y,x2:b.x,y2:b.y,class:'e','stroke-opacity':(.08+w*.35).toFixed(2)},eg)}
const glow=mk('defs',{});glow.innerHTML='<radialGradient id="g1"><stop offset="0" stop-color="#36d6c3" stop-opacity=".55"/><stop offset="1" stop-color="#36d6c3" stop-opacity="0"/></radialGradient><radialGradient id="g2"><stop offset="0" stop-color="#ff7a59" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a59" stop-opacity="0"/></radialGradient>';
const NG=[];
L.forEach((lay,i)=>lay.forEach((n,j)=>{const o=i==3;const h=mk('circle',{cx:n.x,cy:n.y,r:o?26:20,fill:o?'url(#g2)':'url(#g1)',opacity:0});n.h=h;
mk('circle',{cx:n.x,cy:n.y,r:o?11:i==0?9:7,fill:o?'#ff7a59':i==0?'#36d6c3':'#1b212b',stroke:o?'#ff7a59':'#36d6c3','stroke-width':1.5});
if(i==0)mk('text',{x:n.x-18,y:n.y+5,'text-anchor':'end',class:'lab'}).textContent=inp[j];
if(o)mk('text',{x:n.x+20,y:n.y+5,class:'lab'}).textContent=out[j];}));
['Skills','Hidden','Hidden','Output'].forEach((t,i)=>mk('text',{x:xs[i],y:424,'text-anchor':'middle',class:'lt'}).textContent=t);
const pg=mk('g',{}),P=[];
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const spawn=()=>{const st=E.filter(e=>e.a.x==xs[0]);let e=st[Math.floor(Math.random()*st.length)];P.push({e,t:0,c:mk('circle',{r:3,fill:'#36d6c3'},pg)})};
let vis=true,last=0;
const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting});io.observe(svg);
const tick=ts=>{requestAnimationFrame(tick);if(!vis)return;const dt=Math.min(50,ts-last);last=ts;
if(P.length<14&&Math.random()<.06)spawn();
for(let k=P.length-1;k>=0;k--){const p=P[k];p.t+=dt/700;
if(p.t>=1){const n=p.e.b;n.h.setAttribute('opacity',1);n.f=1;const nx=E.filter(e=>e.a===n&&Math.random()<e.w);
if(nx.length){p.e=nx[0];p.t=0;if(n.x==xs[2])p.c.setAttribute('fill','#ff7a59')}else{p.c.remove();P.splice(k,1);continue}}
const {a,b}=p.e;p.c.setAttribute('cx',a.x+(b.x-a.x)*p.t);p.c.setAttribute('cy',a.y+(b.y-a.y)*p.t)}
L.flat().forEach(n=>{if(n.f>0){n.f=Math.max(0,n.f-dt/900);n.h.setAttribute('opacity',n.f.toFixed(2))}})};
if(still){L[3].forEach(n=>n.h.setAttribute('opacity',.8));L[1].slice(1,4).forEach(n=>n.h.setAttribute('opacity',.6))}else requestAnimationFrame(tick);
}
