import { app, db, fs } from "./fb.js";
import { CONFIG as C } from "../config.js";
import { getAuth, signInWithEmailAndPassword, onAuthStateChanged, signOut, updatePassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
const auth=getAuth(app),$=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const staff=await (await fetch("data/staff.json")).json();
let rows=[];
$("#login").onsubmit=async e=>{e.preventDefault();$("#err").textContent="";try{await signInWithEmailAndPassword(auth,C.adminEmail,$("#pw").value)}catch{$("#err").textContent="密碼錯誤"}};
onAuthStateChanged(auth,u=>{$("#login").hidden=!!u;$("#panel").hidden=!u;if(u)load()});
$("#out").onclick=()=>signOut(auth);
$("#chg").onclick=async()=>{const p=$("#np").value;if(p.length<8)return alert("密碼至少 8 個字元");try{await updatePassword(auth.currentUser,p);$("#np").value="";alert("密碼已更新")}catch{alert("請先登出再重新登入後，再更改密碼")}};
$("#date").value=new Date().toLocaleDateString("sv");$("#date").onchange=load;
$("#csv").onclick=()=>{const h="時段,角色名,伺服器,備註,狀態,編號\n"+rows.map(r=>[r.sessionLabel,r.name,r.server,r.note,r.status,r.code].map(v=>`"${String(v??"").replace(/"/g,'""')}"`).join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+h],{type:"text/csv"}));a.download=`預約_${$("#date").value}.csv`;a.click()};
$("#tb").onclick=async e=>{
  const c=e.target.dataset.c;if(!c||!confirm("確定取消這筆預約？名額會釋出。"))return;
  try{await fs.runTransaction(db,async t=>{
    const br=fs.doc(db,"bookings",c),b=await t.get(br);
    if(!b.exists()||b.data().status!=="active")return;
    t.update(br,{status:"cancelled"});
    t.update(fs.doc(db,"events",b.data().event),{[`sessions.${b.data().session}.count`]:fs.increment(-1)});
  });load()}catch{alert("取消失敗，請重新整理後再試")}
};
async function load(){
  const d=$("#date").value;if(!d)return;
  const er=fs.doc(db,"events",d),es=await fs.getDoc(er),ev=$("#ev");
  if(es.exists()){
    const e=es.data();
    ev.innerHTML=`<p>狀態：${e.open?"開放預約中":"已關閉"}　<button id="tg">${e.open?"關閉預約":"重新開放"}</button></p>`+Object.values(e.sessions).map(s=>`<p>${esc(s.label)}：${s.count} / ${s.cap}</p>`).join("")+`<p>主題</p><input id="th" type="text" value="${esc(e.theme||"")}" placeholder="選填，例如：變裝日・黑白"><button id="sv">儲存主題</button>`;
    $("#tg").onclick=async()=>{await fs.updateDoc(er,{open:!e.open});load()};
    $("#sv").onclick=async()=>{await fs.updateDoc(er,{theme:$("#th").value.trim()});load()};
  }else{
    ev.innerHTML=`<p class="msg">這天尚未開放預約</p><input id="la" type="text" placeholder="第一段時間，例如 20:00"><input id="lb" type="text" placeholder="第二段時間，例如 21:00"><input id="tm" type="text" placeholder="主題（選填，例如：變裝日・黑白）"><button id="mk">開放這天（每段 ${C.slotsPerSession} 位）</button>`;
    $("#mk").onclick=async()=>{const s=(l,v)=>({label:v||l,cap:C.slotsPerSession,count:0});await fs.setDoc(er,{open:true,theme:$("#tm").value.trim(),sessions:{A:s("第一段",$("#la").value),B:s("第二段",$("#lb").value)}});load()};
  }
  const ss=await fs.getDoc(fs.doc(db,"shifts",d)),on=new Set(ss.exists()?ss.data().staff:[]);
  $("#sh").innerHTML=staff.map(s=>`<button class="chip${on.has(s.id)?" on":""}" data-id="${s.id}">${esc(s.name)}</button>`).join("");
  $("#sh").onclick=async e=>{const id=e.target.dataset.id;if(!id)return;on.has(id)?on.delete(id):on.add(id);e.target.classList.toggle("on");await fs.setDoc(fs.doc(db,"shifts",d),{staff:[...on]})};
  const q=await fs.getDocs(fs.query(fs.collection(db,"bookings"),fs.where("event","==",d)));
  rows=q.docs.map(x=>({code:x.id,...x.data()})).sort((a,b)=>(a.session+a.name).localeCompare(b.session+b.name));
  const act=rows.filter(r=>r.status==="active").length;
  $("#cnt").textContent=`有效預約 ${act} 人，已取消 ${rows.length-act} 人`;
  $("#tb").innerHTML=rows.map(r=>`<tr><td>${esc(r.sessionLabel)}</td><td>${esc(r.name)}</td><td>${esc(r.server)}</td><td>${esc(r.note)}</td><td>${r.status==="active"?"有效":"已取消"}</td><td>${r.code}</td><td>${r.status==="active"?`<button class="chip" data-c="${r.code}">取消</button>`:""}</td></tr>`).join("");
}
