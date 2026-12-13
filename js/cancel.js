import { db, fs } from "./fb.js";
const $=s=>document.querySelector(s);
$("#f").onsubmit=async e=>{
  e.preventDefault();$("#res").textContent="";
  const code=$("#code").value.trim().toUpperCase(),ref=fs.doc(db,"bookings",code);
  try{
    await fs.runTransaction(db,async t=>{
      const b=await t.get(ref);
      if(!b.exists())throw new Error("找不到這組預約編號。");
      if(b.data().status!=="active")throw new Error("這筆預約已經取消過了。");
      const er=fs.doc(db,"events",b.data().event);
      t.update(ref,{status:"cancelled"});
      t.update(er,{[`sessions.${b.data().session}.count`]:fs.increment(-1),last:code});
    });
    $("#res").className="ok";$("#res").textContent="已取消，名額已釋出。";
  }catch(x){$("#res").className="msg";$("#res").textContent=x.message.startsWith("Missing")?"取消失敗，請稍後再試。":x.message}
};
