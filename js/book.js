import { db, fs } from "./fb.js";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const today=new Date().toLocaleDateString("sv"),wd=["日","一","二","三","四","五","六"];
const snap=await fs.getDocs(fs.query(fs.collection(db,"events"),fs.where("open","==",true)));
const evs=snap.docs.map(d=>({id:d.id,...d.data()})).filter(e=>e.id>=today).sort((a,b)=>a.id<b.id?-1:1);
const left=s=>s.cap-s.count;
$("#cal").innerHTML=evs.length?evs.map(e=>`<button type="button" class="day" data-ev="${e.id}"><b>${e.id.slice(5).replace("-","/")}</b><span>週${wd[new Date(e.id+"T00:00").getDay()]}</span>${e.theme?`<em>${esc(e.theme)}</em>`:""}${Object.values(e.sessions).map(s=>`<span>${esc(s.label)}　${left(s)<=0?"額滿":"剩 "+left(s)+" 位"}</span>`).join("")}</button>`).join(""):`<p class="msg">目前沒有開放的場次，請留意 Discord 公告。</p>`;
$("#events").innerHTML=evs.map(e=>`<h3>${e.id}${e.theme?"　"+esc(e.theme):""}</h3>`+Object.entries(e.sessions).map(([k,s])=>`<label class="slot${left(s)<=0?" full":""}"><input type="radio" name="slot" value="${e.id}|${k}"${left(s)<=0?" disabled":""}>${esc(s.label)}　<span>${left(s)<=0?"已額滿":"剩 "+left(s)+" 位"}</span></label>`).join("")).join("");
$("#cal").onclick=e=>{const b=e.target.closest(".day");if(!b)return;const r=document.querySelector(`input[name=slot][value^="${b.dataset.ev}|"]:not(:disabled)`);if(r)r.checked=true;$("#f").scrollIntoView({behavior:"smooth"})};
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
