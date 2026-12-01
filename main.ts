import fs from"node:fs"
const E=e=>({e}),g=v=>{if(v?.e)throw v;return v},th=c=>{throw E(c)},K=[0,"#DIV/0!","#VALUE!","#REF!","#NAME?","#N/A","#NUM!","#CIRC!"],I=isFinite,Q=v=>typeof v=="number",R=v=>Q(v)?0:typeof v=="string"?1:2,EP=-25569
let SE
function N(v){if(v?.e)return v;if(Q(v))return I(v)?v:E(6);if(typeof v=="string"){let t=v.trim(),p=t.endsWith("%");if(p)t=t.slice(0,-1);let x=Number(t);if(!/^[-+]?[\d.eE]+$/.test(t)||x!==x)return E(2);if(p)x/=100;return I(x)?x:E(6)}return v?1:0}
const T=v=>typeof v=="string"?v:v==null?"":typeof v=="boolean"?(v?"TRUE":"FALSE"):""+Number(v.toPrecision(15))
const Bo=v=>typeof v=="boolean"?v:Q(v)?v!=0:v==null?false:v?.e?v:(u=>u=="TRUE"?true:u=="FALSE"?false:E(2))(v.toUpperCase())
function Cm(a,b){let z=(v,w)=>v==null?(Q(w)?0:typeof w=="string"?"":false):v;a=z(a,b);b=z(b,a);let x=R(a),y=R(b);if(x!=y)return x<y?-1:1;if(x==1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0}
const J=v=>Math.trunc(g(N(v)))
const RF=w=>{let q=w.replace(/\$/g,"");return/^[A-Z]\d+$/i.test(q)?(+q.slice(1)-1)*26+(q.charCodeAt(0)&223)-65:-1}
function bnd(a){let p=a[1],q=a[2]??a[1],A=p/26|0,B=p%26,C=q/26|0,D=q%26;return[A<C?A:C,B<D?B:D,A<C?C:A,B<D?D:B]}
function P(s){
let i=0
const c=()=>{while(s[i]==" ")i++;return s[i]},wd=()=>{let j=i;while(i<s.length&&/[\w$]/.test(s[i]))i++;return s.slice(j,i)}
function prim(){
let k=c()
if(/\d/.test(k)){let m=/^\d+(\.\d+)?/.exec(s.slice(i));i+=m[0].length;return[0,+m[0]]}
if(k=='"'){let m=/^"((?:""|[^"])*)"/.exec(s.slice(i));i+=m[0].length;return[1,m[1].replace(/""/g,'"')]}
if(k=="("){i++;let e=ex();if(c()==")")i++;return e}
let w=wd(),id=RF(w)
if(id>=0){SE.add(id);if(c()==":"){i++;c();let j2=RF(wd()),B=bnd([4,id,j2]);for(let r=B[0];r<=B[2];r++)for(let k2=B[1];k2<=B[3];k2++)SE.add(r*26+k2);return[4,id,j2]}return[3,id]}
let u=w.toUpperCase()
if(u=="TRUE"||u=="FALSE")return[2,u=="TRUE"]
if(c()=="("){i++;let a=[];for(;;){a.push(ex());if(c()!=",")break;i++}if(c()==")")i++;return[5,u,a]}
return[8,u]
}
function un(){let k=c();if(k=="-"||k=="+"){i++;let e=un();return k=="-"?[7,e]:e}let e=prim();while(c()=="%"){i++;e=[9,e]}return e}
const lv=(f,o)=>{let l=f();for(;;){let k=c();if(!o.includes(k))break;i++;l=[6,k,l,f()]}return l},pw=()=>lv(un,"^"),ml=()=>lv(pw,"*/"),ad=()=>lv(ml,"+-"),ct=()=>lv(ad,"&")
function ex(){let l=ct();for(;;){c();let m=/^[<>=]([=>])?/.exec(s.slice(i));if(!m)break;i+=m[0].length;l=[6,m[0],l,ct()]}return l}
return ex()
}
function solve(txt){
let C=[],F=[],ed={},cy={}
for(let ln of txt.split("\n")){
if(!ln)continue
let t=ln.indexOf("\t"),rf=ln.slice(0,t),ct=ln.slice(t+1),id=RF(rf)
if(ct[0]=="="){SE=new Set();C[id]={f:P(ct.slice(1))};ed[id]=SE;F.push(rf)}
else C[id]={v:ct[0]=="'"?ct.slice(1):ct=="TRUE"?true:ct=="FALSE"?false:/^-?\d*\.?\d+$/.test(ct)?+ct:ct}
}
const rc=f=>{let s=new Set(),q=[f];while(q.length){let x=q.pop();for(let y of ed[x]||[]){if(y==f)return 1;if(!s.has(y)){s.add(y);q.push(y)}}}return 0}
for(let q of F)if(rc(RF(q)))cy[RF(q)]=1
function val(id){let c=C[id];if(!c)return null;if(!c.f)return c.v;if(cy[id])return E(7);if(c.v!==undefined)return c.v;try{return c.v=ev(c.f)}catch(e){return c.v=e?.e?e:E(2)}}
function cellsOf(a){let B=bnd(a),o=[];for(let r=B[0];r<=B[2];r++)for(let c=B[1];c<=B[3];c++)o.push(val(r*26+c));return o}
function lookup(v,L,t){let b=-1;for(let i=0;i<L.length;i++){let c=L[i];if(c==null||c.e||R(c)!=R(v))continue;let d=Cm(c,v);if(t==0){if(d==0)return i}else if(t==1?d<=0:d>=0)b=i;else break}return b}
function call(n,A){
const L=(a,b)=>{if(A.length<a|A.length>b)th(2)},isRef=a=>a[0]==3||a[0]==4,TB=a=>{if(!isRef(a))th(2);return bnd(a)},JE=i=>J(ev(A[i])),OK=s=>{if(!(s>=61&&s<=2958465))th(6);return s},V0=()=>{let v=ev(A[0]);if(v==null)th(5);return[v,TB(A[1])]}
if(n=="SUM"||n=="AVERAGE"||n=="MIN"||n=="MAX"){
L(1,999)
let s=0,c=0,mn=1/0,mx=-1/0,m="UVIA".indexOf(n[1])
for(let a of A){let vs=isRef(a)?cellsOf(a):[g(N(ev(a)))];for(let v of vs){g(v);if(Q(v)){s+=v;c++;if(v<mn)mn=v;if(v>mx)mx=v;if(m<2&&!I(s))th(6)}}}
return m?m==1?c?s/c:th(1):c?m==2?mn:mx:0:s
}
if(n=="COUNT"){
L(1,999)
let c=0
for(let a of A){
if(isRef(a)){for(let v of cellsOf(a))if(Q(v))c++}
else{let v;try{v=ev(a)}catch(e){continue}if(Q(v)||typeof v=="boolean"||typeof v=="string"&&!N(v).e)c++}
}
return c
}
if(n=="IF"){
L(2,3)
return g(Bo(ev(A[0])))?ev(A[1]):A.length==3?ev(A[2]):false
}
if(n=="VLOOKUP"){
L(3,4)
let[v,B]=V0(),col=JE(2),ap=true
if(A.length==4)ap=g(Bo(ev(A[3])))
if(col<1)th(2)
if(col>B[3]-B[1]+1)th(3)
let f=lookup(v,cellsOf([4,B[0]*26+B[1],B[2]*26+B[1]]),ap?1:0)
if(f<0)th(5)
return g(val((B[0]+f)*26+B[1]+col-1))
}
if(n=="INDEX"){
L(2,3)
let B=TB(A[0]),h=B[2]-B[0]+1,w=B[3]-B[1]+1,row,col
if(A.length==3){row=JE(1);col=JE(2)}
else{let x=JE(1);if(h==1&&w>1){row=1;col=x}else{row=x;col=1}}
if(row<1||col<1)th(2)
if(row>h||col>w)th(3)
return g(val((B[0]+row-1)*26+B[1]+col-1))
}
if(n=="MATCH"){
L(2,3)
let[v,B]=V0(),t=1
if(A.length==3){let x=JE(2);t=x>0?1:x<0?-1:0}
if(B[2]-B[0]>0&&B[3]-B[1]>0)th(5)
let f=lookup(v,cellsOf(A[1]),t)
if(f<0)th(5)
return f+1
}
if(n=="CONCAT"){
L(1,999)
let o=""
for(let a of A){let vs=isRef(a)?cellsOf(a):[ev(a)];for(let v of vs){g(v);o+=T(v)}}
return o
}
if(n=="LEFT"||n=="RIGHT"){
L(1,2)
let s=T(ev(A[0])),nn=1
if(A.length==2)nn=JE(1)
if(nn<0)th(2)
return n=="LEFT"?s.slice(0,nn):nn?s.slice(-nn):""
}
if(n=="LEN"){L(1,1);return T(ev(A[0])).length}
if(n=="DATE"){
L(3,3)
let y=JE(0),m=JE(1),d=JE(2)
if(y<1900||y>9999)th(6)
return OK(Date.UTC(y,m-1,d)/864e5-EP)
}
if(n=="YEAR"||n=="MONTH"||n=="DAY"){
L(1,1)
let s=OK(JE(0)),d=new Date((EP+s)*864e5)
return n=="YEAR"?d.getUTCFullYear():n=="MONTH"?d.getUTCMonth()+1:d.getUTCDate()
}
th(4)
}
function ev(e){
let t=e[0]
if(t<3)return e[1]
if(t==3)return g(val(e[1]))
if(t==4)th(2)
if(t==8)th(4)
if(t==9){let x=g(N(ev(e[1])))/100;if(!I(x))th(6);return x}
if(t==7)return-g(N(ev(e[1])))
if(t==6){
let a=ev(e[2]),b=ev(e[3]),o=e[1]
if(o=="&")return T(a)+T(b)
if("=<>".includes(o[0])){let c=Cm(a,b);return o=="="?c==0:o=="<>"?c!=0:o=="<"?c<0:o==">"?c>0:o=="<="?c<=0:c>=0}
let x=g(N(a)),y=g(N(b)),r
if(o=="+")r=x+y
else if(o=="-")r=x-y
else if(o=="*")r=x*y
else if(o=="/"){if(y==0)th(1);r=x/y}
else{if(x==0&&y==0)th(6);if(x==0&&y<0)th(1);r=x**y;if(r!==r)th(6)}
if(!I(r))th(6)
return r
}
return call(e[1],e[2])
}
const fmt=v=>v==null?"0":v.e?K[v.e]:typeof v=="string"?JSON.stringify(v):v===true?"TRUE":v===false?"FALSE":""+v
let o=""
for(let q of F)o+=q+"\t"+fmt(val(RF(q)))+"\n"
return o
}
const{MAKEFUN_INPUT_DIR:IN="/input",MAKEFUN_OUTPUT_DIR:OU="/output"}=process.env
for(let id of fs.readdirSync(IN)){try{fs.mkdirSync(OU+"/"+id,{recursive:true});fs.writeFileSync(OU+"/"+id+"/values.txt",solve(fs.readFileSync(IN+"/"+id+"/workbook.txt","utf8")))}catch{}}
