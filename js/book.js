import { db, fs } from "./fb.js";
const $=s=>document.querySelector(s);
const today=new Date().toLocaleDateString("sv");
const snap=await fs.getDocs(fs.query(fs.collection(db,"events"),fs.where("open","==",true)));
const evs=snap.docs.map(d=>({id:d.id,...d.data()})).filter(e=>e.id>=today).sort((a,b)=>a.id<b.id?-1:1);
$("#events").innerHTML=evs.length?evs.map(e=>`<h3>${e.id}</h3>`+Object.entries(e.sessions).map(([k,s])=>{const left=s.cap-s.count;return `<label class="slot${left<=0?" full":""}"><input type="radio" name="slot" value="${e.id}|${k}"${left<=0?" disabled":""}>${s.label}　<span>${left<=0?"已額滿":`剩 ${left} 位`}</span></label>`}).join("")).join(""):`<p class="msg">目前沒有開放的場次，請留意 Discord 公告。</p>`;
$("#f").onsubmit=async e=>{
  e.preventDefault();
  const sel=document.querySelector("input[name=slot]:checked"),err=$("#err");err.textContent="";
  if(!sel)return err.textContent="請先選擇場次。";
  const [evId,sid]=sel.value.split("|");
  const code=Array.from(crypto.getRandomValues(new Uint8Array(8)),b=>"ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[b%32]).join("");
  $("#go").disabled=true;
  try{
    await fs.runTransaction(db,async t=>{
      const er=fs.doc(db,"events",evId),es=await t.get(er),s=es.data().sessions[sid];
      if(!es.data().open||s.count>=s.cap)throw new Error("full");
      t.update(er,{[`sessions.${sid}.count`]:fs.increment(1),last:code});
      t.set(fs.doc(db,"bookings",code),{event:evId,session:sid,sessionLabel:s.label,name:$("#name").value.trim(),server:$("#server").value.trim(),note:$("#note").value.trim(),status:"active",created:fs.serverTimestamp()});
    });
    $("#f").hidden=true;$("#done").hidden=false;$("#code").textContent=code;
  }catch(x){err.textContent=x.message==="full"?"這個時段剛剛額滿了，請選其他場次。":"預約失敗，請重新整理後再試。";$("#go").disabled=false}
};
