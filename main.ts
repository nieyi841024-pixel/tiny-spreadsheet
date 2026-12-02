import{mkdirSync,readFileSync,writeFileSync}from'node:fs';
const e=c=>({e:c}),i=v=>v&&typeof v=='object';
const f=x=>Number.isFinite(x)?x:e('#NUM!');
const w=v=>i(v)?v:Math.trunc(v);
const R=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)\s*(%?)\s*$/i;
const N=v=>{let m;return typeof v=='number'?v:v===null?0:i(v)?v:typeof v=='boolean'?(v?1:0):(m=R.exec(v))?m[2]?+m[1]/100:+m[1]:e('#VALUE!');};
const T=v=>typeof v=='string'?v:v===null?'':i(v)?v:typeof v=='boolean'?(v?'TRUE':'FALSE'):String(+v.toPrecision(15));
const B=v=>typeof v=='boolean'?v:i(v)?v:v===null?false:typeof v=='number'?v!==0:v.toUpperCase()==='TRUE'?true:v.toUpperCase()==='FALSE'?false:e('#VALUE!');
const z=v=>typeof v=='number'?0:typeof v=='string'?'':false;
const O=(a,b)=>{if(a===null)a=z(b);if(b===null)b=z(a);if(typeof a!==typeof b)return typeof a=='number'||typeof a=='string'&&typeof b=='boolean'?-1:1;if(typeof a=='string')return(a=a.toLowerCase(),b=b.toLowerCase(),(a<b)-(a>b));return Math.sign(+a-+b);};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d?\d?(?::\$?[A-Z]\$?[1-9]\d?\d?)?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/gy;
function tk(s){const o=[];for(const m of s.matchAll(TR)){let k=1;while(m[k]===undefined)k++;o.push([k-1,m[k]]);}return o;}
const cc=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function ps(s){
const T=tk(s);let j=0;
const is=v=>T[j]&&T[j][0]===4&&T[j][1]===v;
const ex=m=>{let l=un();for(;;){const t=T[j];if(!t||t[0]!==4)break;const p=+"111233445"["=<>&+-*/^".indexOf(t[1][0])];if(!(p>=m))break;j++;l=['b',t[1],l,ex(p+1)];}return l;};
function un(){if(is('-')||is('+')){const o=T[j++][1];return['n',o,un()];}let a=pr();while(is('%')){j++;a=['p',a];}return a;}
function pr(){const t=T[j++];if(!t)throw 0;
if(t[0]<2)return['l',t[0]?t[1].slice(1,-1).replaceAll('""','"'):+t[1]];
if(t[0]===2){const s=t[1].replaceAll('$','').split(':'),a=cc(s[0]),b=s[1]?cc(s[1]):a;return s.length<2?['r',a[0],a[1]]:['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];}
if(t[0]===3){const u=t[1].toUpperCase();
if(is('(')){j++;const a=[];while(!is(')')){a.push(ex(1));if(!is(','))break;j++;}if(!is(')'))throw 0;j++;return['f',u,a];}
if(u==='TRUE')return['l',true];if(u==='FALSE')return['l',false];return['m',u];}
if(t[1]==='('){const a=ex(1);if(!is(')'))throw 0;j++;return a;}throw 0;}
return ex(1);}
const cf=s=>s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?Number(s):s;
const fm=v=>i(v)?v.e:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):v===null?'0':String(v||0);
function sv(text){const C=new Map();for(const l of text.split('\n')){
if(!l)continue;const p=l.split('\t'),c=p[0].charCodeAt(0)-64,r=+p[0].slice(1),s=p[1],q=s[0]==='=';
C.set(r*32+c,{c,r,rf:p[0],f:q,a:q?ps(s.slice(1)):null,v:q?undefined:cf(s)});}
const F=[...C.values()].filter(x=>x.f);
for(const x of F){const s=new Set(),w2=n=>{
if(n[0]==='r'){const g=C.get(n[2]*32+n[1]);if(g&&g.f)s.add(g);}
else if(n[0]==='g'){for(const g of F)if(g.c>=n[1]&&g.c<=n[3]&&g.r>=n[2]&&g.r<=n[4])s.add(g);}
else for(const a of n[0]==='b'?[n[2],n[3]]:n[0]==='f'?n[2]:n[0]==='n'?[n[2]]:n[0]==='p'?[n[1]]:[])w2(a);};w2(x.a);x.dp=[...s];}
const CC=new Set();
for(const v of F){const s=new Set([v]),q=[...v.dp];while(q.length){const x=q.pop();if(x===v){CC.add(v);break;}if(!s.has(x)){s.add(x);q.push(...x.dp);}}}
const rt=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;function cv(c,r){const x=C.get(r*32+c);if(!x)return null;if(!x.f)return x.v;if(CC.has(x))return e('#CIRC!');if(x.v===undefined){x.v=ev(x.a);if(x.v===null)x.v=0;}return x.v;}
function co(q){const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(cv(c,r));return o;}function ns(a){const o=[];let v;for(const n of a){const q=rt(n);if(q){for(const w of co(q)){if(i(w))return w;if(typeof w=='number')o.push(w);}}else if(i(v=N(ev(n))))return v;else o.push(v);}return o;}
function lk(v,l,t){let g=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||v===null||i(x)||i(v)||typeof x!==typeof v)continue;const o=O(x,v);if(!t){if(!o)return k;continue;}if(t===1?o<=0:o>=0)g=k;else break;}return g;}const ag=(a,z,s,y)=>{const x=ns(a);if(x.e)return x;let m=z;for(const v of x)m=s(m,v);return y(m,x.length);};const ac=(a,l,h)=>a.length<l|a.length>h;function sd(a,l){if(ac(a,1,2))return e('#VALUE!');const t=T(ev(a[0]));if(i(t))return t;const n=a.length>1?w(N(ev(a[1]))):1;return i(n)?n:n<0?e('#VALUE!'):l?t.slice(0,n):n?t.slice(-n):'';}function pt(a,k){if(ac(a,1,1))return e('#VALUE!');let n=N(ev(a[0]));if(i(n))return n;if((n=Math.floor(n))<61||n>2958465)return e('#NUM!');const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k];}
const vl=(a,l,h)=>{if(ac(a,l,h))return e('#VALUE!');const v=ev(a[0]),q=rt(a[1]);return i(v)?v:v===null?e('#N/A'):!q?e('#VALUE!'):[v,q];};
const FN={
SUM(a){return ag(a,0,(m,v)=>m+v,f);},
AVERAGE(a){return ag(a,0,(m,v)=>m+v,(m,n)=>n?f(m/n):e('#DIV/0!'));},
MIN(a){return ag(a,Infinity,(m,v)=>v<m?v:m,m=>m===Infinity?0:m);},
MAX(a){return ag(a,-Infinity,(m,v)=>v>m?v:m,m=>m===-Infinity?0:m);},
COUNT(a){let n=0;for(const q of a){const r=rt(q);if(r){for(const v of co(r))if(typeof v=='number')n++;continue;}const v=ev(q);if(typeof v=='number')n++;else if(v!==null&&typeof v!=='object'&&!i(N(v)))n++;}return n;},
IF(a){if(ac(a,2,3))return e('#VALUE!');const c=B(ev(a[0]));if(i(c))return c;return c?ev(a[1]):a.length>2?ev(a[2]):false;},
VLOOKUP(a){const r=vl(a,3,4);if(r.e)return r;const v=r[0],q=r[1];const c=w(N(ev(a[2])));if(i(c))return c;const p=a.length>3?B(ev(a[3])):true;if(i(p))return p;if(c<1)return e('#VALUE!');if(c>q[2]-q[0]+1)return e('#REF!');const k=lk(v,co([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?e('#N/A'):cv(q[0]+c-1,q[1]+k);},
INDEX(a){if(ac(a,2,3))return e('#VALUE!');const q=rt(a[0]);if(!q)return e('#VALUE!');let r=w(N(ev(a[1])));if(i(r))return r;let c=a.length>2?w(N(ev(a[2]))):1;if(i(c))return c;if(a.length<3&&q[1]===q[3]&&q[2]>q[0]){c=r;r=1;}if(r<1||c<1)return e('#VALUE!');if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return e('#REF!');return cv(q[0]+c-1,q[1]+r-1);},
MATCH(a){const r=vl(a,2,3);if(r.e)return r;const v=r[0],q=r[1];let t=a.length>2?w(N(ev(a[2]))):1;if(i(t))return t;t=Math.sign(t);if(q[1]!==q[3]&&q[0]!==q[2])return e('#N/A');const k=lk(v,co(q),t);return k<0?e('#N/A'):k+1;},
CONCAT(a){let s='';for(const q of a){const r=rt(q);for(const v of r?co(r):[ev(q)]){const t=T(v);if(i(t))return t;s+=t;}}return s;},
LEFT(a){return sd(a,1);},
RIGHT(a){return sd(a,0);},
LEN(a){if(ac(a,1,1))return e('#VALUE!');const t=T(ev(a[0]));return i(t)?t:t.length;},
DATE(a){if(ac(a,3,3))return e('#VALUE!');const p=a.map(x=>w(N(ev(x))));for(const v of p)if(i(v))return v;if(p[0]<1900||p[0]>9999)return e('#NUM!');const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return s>=61&&s<=2958465?s:e('#NUM!');},
YEAR(a){return pt(a,0);},
MONTH(a){return pt(a,1);},
DAY(a){return pt(a,2);}};
function ev(n){
switch(n[0]){
case 'l':return n[1];case 'r':return cv(n[1],n[2]);case 'g':case 'm':return e(n[0]==='g'?'#VALUE!':'#NAME?');
case 'n':{const v=ev(n[2]);if(n[1]==='+')return v;const x=N(v);return i(x)?x:x===0?0:-x;}
case 'p':{const x=N(ev(n[1]));return i(x)?x:x/100;}
case 'f':{const g=FN[n[1]];return g?g(n[2]):e('#NAME?');}
default:{const o=n[1],a=ev(n[2]),b=ev(n[3]);if(o==='&'){const s=T(a);if(i(s))return s;const t=T(b);return i(t)?t:s+t;}
const c=o[0];if(c==='='||c==='<'||c==='>'){if(i(a))return a;if(i(b))return b;const r=O(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];}
const x=N(a);if(i(x))return x;const y=N(b);if(i(y))return y;const p=Math.pow(x,y);return o==='+'?f(x+y):o==='-'?f(x-y):o==='*'?f(x*y):o==='/'?y===0?e('#DIV/0!'):f(x/y):x===0&&y===0?e('#NUM!'):x===0&&y<0?e('#DIV/0!'):p!==p?e('#NUM!'):f(p);}}}
let out='';for(const x of C.values())if(x.f)out+=`${x.rf}\t${fm(cv(x.c,x.r))}\n`;
return out;}
const I=process.env.MAKEFUN_INPUT_DIR??'/input',U=process.env.MAKEFUN_OUTPUT_DIR??'/output';
for(let k=0;k<10;k++){const id=k<9?'i00'+(k+1):'i010',p=U+'/'+id;mkdirSync(p,{recursive:true});writeFileSync(p+'/values.txt',sv(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
