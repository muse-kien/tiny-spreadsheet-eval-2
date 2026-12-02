import{readdirSync as a,readFileSync as b,writeFileSync as c,mkdirSync as d}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const E={d:{e:'#DIV/0!'},v:{e:'#VALUE!'},r:{e:'#REF!'},n:{e:'#NAME?'},a:{e:'#N/A'},u:{e:'#NUM!'},c:{e:'#CIRC!'}};
const isE=v=>v&&typeof v==='object'&&'e'in v;
const K=(x,y)=>y*32+x,Q=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const C=t=>t[0]==="'"?t.slice(1):{TRUE:!0,FALSE:!1}[t]??(/^-?\d+(\.\d+)?$/.test(t)?+t:t);
function W(t){return t.split('\n').filter(Boolean).map(l=>{const i=l.indexOf('\t'),x=l.slice(i+1),n=l.slice(0,i);return{f:x[0]==='=',c:n.charCodeAt(0)-64,r:+n.slice(1),n,x}})}
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function Y(s){const o=[];let a=0;const G=[v=>+v,v=>v.slice(1,-1).replace(/""/g,'"'),v=>v.replaceAll('$','')];while(a<s.length){TR.lastIndex=a;const m=TR.exec(s);if(!m)break;a=TR.lastIndex;for(let g=1;g<6;g++)if(m[g]!==void 0){o.push([g-1,g<4?G[g-1](m[g]):m[g]]);break}}return o}
function P(s,D){const T=Y(s);let i=0;
const j=v=>T[i]?.[0]===4&&T[i][1]===v,q=v=>{if(j(v))i++;else throw 0};
const p=()=>{const t=T[i++];if(!t)throw 0;if(t[0]<2)return[0,t[1]];
if(t[0]===2){const g=t[1].split(':'),a=Q(g[0]),h=Q(g[1]||g[0]),c1=Math.min(a[0],h[0]),r1=Math.min(a[1],h[1]),c2=Math.max(a[0],h[0]),r2=Math.max(a[1],h[1]);if(g.length<2){D.add(K(a[0],a[1]));return[1,a[0],a[1]]}for(let r=r1;r<=r2;r++)for(let c=c1;c<=c2;c++)D.add(K(c,r));return[2,c1,r1,c2,r2]}
if(t[0]===3){if(j('(')){i++;const A=[];if(!j(')')){A.push(V(0));while(j(',')){i++;A.push(V(0))}}q(')');return[4,t[1],A]}return[0,{TRUE:!0,FALSE:!1}[t[1]]??E.n]}
if(t[1]==='('){const a=V(0);q(')');return a}throw 0};
const u=()=>j('-')?[6,T[i++][1],u()]:j('+')?(i++,u()):p();
const pc=()=>{let a=u();for(;j('%');i++)a=[7,a];return a};
const L=['<=<>=','&','+-','*/','^'];
const V=l=>{let a=l<5?V(l+1):pc();while(l<5&&T[i]?.[0]===4&&L[l].includes(T[i][1])){const o=T[i++][1];a=[5,o,a,V(l+1)]}return a};
const t=V(0);if(T[i])throw 0;return t}
function S(cs){const A=[];
for(const x of cs){x.d=new Set();x.a=x.f?P(x.x.slice(1),x.d):null,x.v=x.f?void 0:C(x.x);A[K(x.c,x.r)]=x}
const L=A.filter(x=>x&&x.f);
const Z=new Set();for(const x of L){const kx=K(x.c,x.r),s=new Set([kx]),t=[...x.d];let k2;while(k2=t.pop()){if(k2===kx){Z.add(kx);break}if(!s.has(k2)){s.add(k2);const g=A[k2];g?.f&&t.push(...g.d)}}}
const y=(c,r)=>{const k=K(c,r),x=A[k];return x?(x.f?Z.has(k)?E.c:x.v===void 0?x.v=z(x.a)??0:x.v:x.v):null};
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
let m;
const N=v=>typeof v==='number'?v:v===null?0:isE(v)?v:typeof v==='boolean'?+v:(m=NT.exec(v))?m[2]?+m[1]/100:+m[1]:E.v;
const U=v=>typeof v==='string'?v:v===null?'':isE(v)?v:typeof v==='boolean'?v?'TRUE':'FALSE':''+(+v.toPrecision(15));
const V=v=>typeof v==='boolean'?v:isE(v)?v:v===null?!1:typeof v==='number'?v!==0:({TRUE:!0,FALSE:!1}[v.toUpperCase()]??E.v);
const nz=(v,w)=>v===null?(typeof w==='number'?0:typeof w==='string'?'':!1):v;
const sk=v=>[typeof v==='number'?0:typeof v==='string'?1:2,typeof v==='string'?v.toLowerCase():v];
const O2=(a,b)=>{a=nz(a,b);b=nz(b,a);const p=sk(a),q=sk(b);return p[0]-q[0]||(p[1]>q[1])-(p[1]<q[1])};
const Q2=n=>n[0]===2?n:n[0]===1?[2,n[1],n[2],n[1],n[2]]:null;
const W2=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(y(c,r));return o};
const N2=a=>{const o=[];for(const x of a){const q=Q2(x);if(q)for(const v of W2(q)){if(typeof v==='number')o.push(v);else if(isE(v))return v}else{const v=N(z(x));if(isE(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1,i=-1;const s=sk(v);for(const x of l){i++;if(x===null||isE(x)||sk(x)[0]!==s[0])continue;const o=O2(x,v);if(!t){if(!o)return i}else if(t===1?o<=0:o>=0)f=i;else break}return f};
const W3=v=>isE(v)?v:Math.trunc(v),C2=(a,l,h)=>a.length>=l&&a.length<=h,F2=x=>Number.isFinite(x)?x:E.u,R=x=>x.reduce((p,q)=>p+q,0);
const iw=v=>W3(N(z(v)));
const G2=f=>a=>{const x=N2(a);return isE(x)?x:f(x)};
const F={SUM:G2(x=>F2(R(x))),AVERAGE:G2(x=>x.length?F2(R(x)/x.length):E.d),MIN:G2(x=>x.length?Math.min(...x):0),MAX:G2(x=>x.length?Math.max(...x):0),COUNT:a=>{let n=0;for(const g of a){const q=Q2(g);if(q){for(const v of W2(q))if(typeof v==='number')n++}else{const v=z(g);n+=typeof v==='number'||typeof v==='boolean'?1:typeof v==='string'&&!isE(N(v))?1:0}}return n},IF:a=>{if(!C2(a,2,3))return E.v;const c=V(z(a[0]));return isE(c)?c:c?z(a[1]):a.length===3?z(a[2]):!1},VLOOKUP:a=>{if(!C2(a,3,4))return E.v;const v=z(a[0]);if(isE(v))return v;if(v===null)return E.a;const q=Q2(a[1]);if(!q)return E.v;const j=iw(a[2]);if(isE(j))return j;const p=a.length===4?V(z(a[3])):!0;if(isE(p))return p;const w=lk(v,W2([2,q[1],q[2],q[1],q[4]]),p?1:0);return j<1?E.v:j>q[3]-q[1]+1?E.r:w<0?E.a:y(q[1]+j-1,q[2]+w)},INDEX:a=>{if(!C2(a,2,3))return E.v;const q=Q2(a[0]);if(!q)return E.v;let r=iw(a[1]),j=1;if(isE(r))return r;if(a.length===3){j=iw(a[2]);if(isE(j))return j}else if(q[2]===q[4]&&q[3]>q[1])j=r,r=1;if(r<1||j<1)return E.v;if(r>q[4]-q[2]+1||j>q[3]-q[1]+1)return E.r;return y(q[1]+j-1,q[2]+r-1)},MATCH:a=>{if(!C2(a,2,3))return E.v;const v=z(a[0]);if(isE(v))return v;if(v===null)return E.a;const q=Q2(a[1]);if(!q)return E.v;let t=a.length===3?iw(a[2]):1;if(isE(t))return t;t=Math.sign(t);const w=lk(v,W2(q),t);return w<0?E.a:w+1},CONCAT:a=>{let s='';for(const g of a){const q=Q2(g);for(const v of q?W2(q):[z(g)]){const t=U(v);if(isE(t))return t;s+=t}}return s},LEFT:a=>side(a,!0),RIGHT:a=>side(a,!1),LEN:a=>{if(!C2(a,1,1))return E.v;const t=U(z(a[0]));return isE(t)?t:t.length},DATE:a=>{if(!C2(a,3,3))return E.v;const p=a.map(iw),e=p.find(isE);if(e)return e;if(p[0]<1900)return E.u;const s=Date.UTC(p[0],p[1]-1,p[2])/864e5-EP;return s<61||s>2958465?E.u:s},YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
function side(a,l){if(!C2(a,1,2))return E.v;const t=U(z(a[0]));if(isE(t))return t;const n=a.length===2?iw(a[1]):1;if(isE(n))return n;return n<0?E.v:l?t.slice(0,n):n===0?'':t.slice(-n)}
function part(a,k){if(!C2(a,1,1))return E.v;let n=N(z(a[0]));if(isE(n))return n;if((n=Math.floor(n))<61||n>2958465)return E.u;const d=new Date((n+EP)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
function z(n){switch(n[0]){case 0:return n[1];case 1:return y(n[1],n[2]);case 2:return E.v;case 6:{const x=N(z(n[2]));return isE(x)?x:-x}case 7:{const x=N(z(n[1]));return isE(x)?x:x/100}case 4:return F[n[1]]?F[n[1]](n[2]):E.n;case 5:{const o=n[1],a=z(n[2]),w=z(n[3]);if(o==='&'){const s=U(a),t=U(w);return isE(s)?s:isE(t)?t:s+t}if('<=<>='.includes(o)){if(isE(a))return a;if(isE(w))return w;const r=O2(a,w);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o]}const x=N(a),v=N(w);if(isE(x))return x;if(isE(v))return v;if(o==='/')return v===0?E.d:F2(x/v);if(o==='^'){if(!x)return!v?E.u:v<0?E.d:0;return F2(x**v)}return F2(o==='+'?x+v:o==='-'?x-v:x*v)}}}
return y}
const EP=-25569;
const fm=v=>typeof v==='number'?''+v:isE(v)?v.e:typeof v==='boolean'?v?'TRUE':'FALSE':JSON.stringify(v);
function J(t){const s=W(t),y=S(s);return s.map(x=>x.f?x.n+'\t'+fm(y(x.c,x.r))+'\n':'').join('')}
for(const id of a(I)){const t=b(I+'/'+id+'/workbook.txt','utf8');d(O+'/'+id,{recursive:!0});c(O+'/'+id+'/values.txt',J(t))}
