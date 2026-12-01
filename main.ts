import*as fs from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const e=v=>v&&typeof v=='object',T=c=>{throw{e:c}};
const N=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/,F=x=>x-x?T('#NUM!'):x;
const n2=v=>{if(typeof v!='string')return v==null?0:+v;const m=N.exec(v);return m?+m[1]/(m[3]?100:1):T('#VALUE!')};
const tX=v=>typeof v=='string'?v:v==null?'':typeof v=='boolean'?(v?'TRUE':'FALSE'):''+ +v.toPrecision(15);
const tB=v=>{if(typeof v!='string')return v!=null&&!!v;return{TRUE:true,FALSE:false}[v.toUpperCase()]??T('#VALUE!')};
const rk=v=>({number:0,string:1}[typeof v]??2);
const bl=(v,t)=>v==null?{number:0,string:''}[t]??false:v;
const od=(a,b)=>{a=bl(a,typeof b);b=bl(b,typeof a);const x=rk(a),y=rk(b);if(x!=y)return(x>y)-(x<y);if(x==1)a=a.toLowerCase(),b=b.toLowerCase();return(a>b)-(a<b)};
const TR=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2})(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),:]))/y;
const cl=s=>{s=s.replaceAll('$','');return[s.charCodeAt(0)-64,+s.slice(1)]};
const EM=-2209161600000;
const ar=(a,l,h=l)=>{if(a.length<l||a.length>h)T('#VALUE!')};
function bn(op,a,b){if(op=='&')return tX(a)+tX(b);if('<=>'.includes(op[0])){const o=od(a,b);return o==0?op.includes('='):o<0?op.includes('<'):op.includes('>')}const x=n2(a),y=n2(b);let p={'+':x+y,'-':x-y,'*':x*y,'/':x/y,'^':x**y}[op];if(op=='/'&&y==0)T('#DIV/0!');if(op=='^'){if(x==0&&y<=0)T(y==0?'#NUM!':'#DIV/0!');if(p!=p)T('#NUM!')}return F(p)}
const sv=text=>{
const at={},fs=[];let G=0;
function ps(s){const t=[];let i=0;s=s.trim();while(i<s.length){TR.lastIndex=i;const m=TR.exec(s);if(!m)throw 0;i=TR.lastIndex;let k=0;while(m[++k]==null);t.push([k,m[k]])}i=0;const Q=[],io=v=>t[i]&&t[i][0]==5&&t[i][1]==v;
const E=p=>{let x=t[i++];if(!x)throw 0;let l;
if(x[0]<3)l=()=>x[0]==1?+x[1]:x[1].replace(/""/g,'"').slice(1,-1);
else if(x[0]<4){const A=cl(x[1]);let q=[A[0],A[1],A[0],A[1]];if(io(':')){i++;const C=cl(t[i++][1]);q=[Math.min(A[0],C[0]),Math.min(A[1],C[1]),Math.max(A[0],C[0]),Math.max(A[1],C[1])]}Q.push(q);l=(v,m)=>m?q:q[0]==q[2]&&q[1]==q[3]?v(q[0],q[1]):T('#VALUE!')}
else if(x[0]<5){const w=x[1].toUpperCase();if(io('(')){i++;const a=[];while(!io(')')){a.push(E(0));if(io(','))i++;else break}i++;l=C=>Object.hasOwn(FN,w)?FN[w](a,C):T('#NAME?')}else l=()=>({TRUE:true,FALSE:false}[w]??T('#NAME?'))}
else if(x[1]=='(')l=E(0),i++;
else if('+-'.includes(x[1])){const u=E(6);l=x[1]=='+'?u:C=>-n2(u(C))||0}
else throw 0;
for(;;){if(io('%')){i++;const q=l;l=C=>n2(q(C))/100;continue}const o=t[i];if(!o||o[0]!=5)break;const j='^*/+-&'.indexOf(o[1]),b=j<0?('=<><=>='.includes(o[1])?1:0):5-(j+1>>1);if(b<=p)break;i++;const q=E(b),r=l;l=C=>bn(o[1],r(C),q(C))}return l};
const f=E(0);if(t[i])throw 0;f.Q=Q;return f}
for(const m of text.matchAll(/^([A-Z]\d+)\t(.*)$/gm)){const ct=m[2],A=cl(m[1]),o={c:A[0],r:A[1],ref:m[1]};if(ct[0]=='=')o.a=ps(ct.slice(1));else o.v=ct[0]=="'"?ct.slice(1):{TRUE:true,FALSE:false}[ct]??(/^-?\d+(\.\d+)?$/.test(ct)?+ct:ct);if(o.a)fs.push(o);at[o.r*32+o.c]=o}
for(const o of fs){const st=[o];o.m=++G;while(st.length&&!o.z){const w=st.pop();for(const q of w.a.Q)for(const g of fs)if(!(g.c<q[0]||g.c>q[2]||g.r<q[1]||g.r>q[3])){if(g==o)o.z=1;else if(g.m!=G){g.m=G;st.push(g)}}}}
const C=(c,r)=>{const o=at[r*32+c];if(!o)return null;if(!o.a)return o.v;if(o.z)T('#CIRC!');return o.v??=o.a(C)??0};
const cl2=(q,s)=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++){try{o.push(C(c,r))}catch(x){if(!s)throw x;o.push(x)}}return o};
const lk=(v,l,t)=>{let f=-1,k=-1;const rv=rk(v);for(const x of l){k++;if(x==null||e(x)||rk(x)!=rv)continue;const o=od(x,v);if(t==0){if(o==0)return k}else if(t==1?o<=0:o>=0)f=k;else break}return f};
const nm=(a,C)=>{const o=[];for(const g of a){const q=g(C,1);if(Array.isArray(q)){for(const v of cl2(q))if(typeof v=='number')o.push(v)}else o.push(n2(q))}return o};
const wn=(g,C)=>Math.trunc(n2(g(C))),rq=(a,i,C)=>{const q=a[i](C,1);return Array.isArray(q)?q:T('#VALUE!')};
const BD=(q,c,r)=>{if(c<1||r<1)T('#VALUE!');if(c>q[2]-q[0]+1||r>q[3]-q[1]+1)T('#REF!')};
const sd=(a,l,C)=>{ar(a,1,2);const t=tX(a[0](C)),n=a[1]?wn(a[1],C):1;if(n<0)T('#VALUE!');return l?t.slice(0,n):n==0?'':t.slice(-n)},pt=(a,k,C)=>{ar(a,1);const n=Math.floor(n2(a[0](C)));if(n<61||n>2958465)T('#NUM!');const t=new Date(864e5*n+EM);return t['getUTC'+['FullYear','Month','Date'][k]]()+(k==1)};
const sm=x=>x.reduce((a,b)=>a+b,0),mm=(a,f,C)=>{const x=nm(a,C);return x.reduce((m,v)=>f(v,m)?v:m,x[0]??0)};
const FN={
SUM:(a,C)=>F(sm(nm(a,C))),
AVERAGE:(a,C)=>{const x=nm(a,C);return F(sm(x)/(x.length||T('#DIV/0!')))},
MIN:(a,C)=>mm(a,(v,m)=>v<m,C),
MAX:(a,C)=>mm(a,(v,m)=>v>m,C),
COUNT:(a,C)=>{let n=0;const c=v=>{if(!e(v)&&v!=null&&rk(v)!=1)n++;else if(typeof v=='string'&&N.test(v))n++};for(const g of a){let q;try{q=g(C,1)}catch(x){continue}if(Array.isArray(q)){n+=cl2(q,1).filter(v=>typeof v=='number').length;continue}c(q)}return n},
IF:(a,C)=>{ar(a,2,3);return tB(a[0](C))?a[1](C):a[2]?a[2](C):!1},
VLOOKUP:(a,C)=>{ar(a,3,4);const v=a[0](C)??T('#N/A');const q=rq(a,1,C),col=wn(a[2],C),ap=a[3]?tB(a[3](C)):true;BD(q,col,1);const k=lk(v,cl2([q[0],q[1],q[0],q[3]],1),ap?1:0);if(k<0)T('#N/A');return C(q[0]+col-1,q[1]+k)},
INDEX:(a,C)=>{ar(a,2,3);const q=rq(a,0,C);let row=wn(a[1],C),col=1;if(a[2])col=wn(a[2],C);else if(q[1]==q[3]&&q[2]>q[0])col=row,row=1;BD(q,col,row);return C(q[0]+col-1,q[1]+row-1)},
MATCH:(a,C)=>{ar(a,2,3);const v=a[0](C)??T('#N/A');const q=rq(a,1,C);let t=1;if(a[2])t=Math.sign(wn(a[2],C));if(q[1]!=q[3]&&q[0]!=q[2])T('#N/A');const k=lk(v,cl2(q,1),t);if(k<0)T('#N/A');return k+1},
CONCAT:(a,C)=>{let s='';for(const g of a){const q=g(C,1);for(const v of Array.isArray(q)?cl2(q):[q])s+=tX(v)}return s},
LEFT:(a,C)=>sd(a,1,C),
RIGHT:(a,C)=>sd(a,0,C),
LEN:(a,C)=>{ar(a,1);return tX(a[0](C)).length},
DATE:(a,C)=>{ar(a,3);const[y,m,d]=a.map(g=>wn(g,C));if(y<1900||y>9999)T('#NUM!');const mo=y*12+m-1,yy=Math.floor(mo/12);const t=new Date(0);t.setUTCFullYear(yy,mo-yy*12,1);const s=(+t-EM)/864e5+d-1;if(!(s>=61&&s<=2958465))T('#NUM!');return s},
YEAR:(a,C)=>pt(a,0,C),
MONTH:(a,C)=>pt(a,1,C),
DAY:(a,C)=>pt(a,2,C)};
const fm=v=>e(v)?v.e:typeof v=='boolean'?(v?'TRUE':'FALSE'):typeof v=='string'?JSON.stringify(v):''+v;
let s='';for(const o of fs){let v;try{v=C(o.c,o.r)}catch(x){v=x}s+=o.ref+'\t'+fm(v)+'\n'}return s;
}
for(const d of fs.readdirSync(I)){fs.mkdirSync(O+'/'+d,{recursive:true});fs.writeFileSync(O+'/'+d+'/values.txt',sv(''+fs.readFileSync(I+'/'+d+'/workbook.txt')))}
