const a=await (await fetch("data/staff.json?v=10")).json();
for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}
const st=document.querySelector("#stage"),th=document.querySelector("#thumbs");let cur=0;
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ph=s=>s.img?`<img src="${esc(s.img)}" alt="${esc(s.name)}">`:"";
th.innerHTML=a.map((s,i)=>`<button data-i="${i}" aria-label="${esc(s.name)}"><span class="tp">${ph(s)}</span></button>`).join("");
function show(i){
  cur=(i+a.length)%a.length;const s=a[cur];
  st.innerHTML=`<div class="pic">${ph(s)}</div><div class="info"><h2>${esc(s.name)}</h2><p class="tag">${esc(s.tag)}</p>${s.topics?.length?`<h3>擅長的話題</h3><ul>${s.topics.map(t=>`<li>${esc(t)}</li>`).join("")}</ul>`:""}${s.recommend?`<h3>餐點推薦</h3><p>${esc(s.recommend)}</p>${s.reason?`<p class="rs">${esc(s.reason)}</p>`:""}`:""}${s.services?.length?`<h3>個人服務</h3><p>${s.services.map(esc).join("、")}</p>`:""}</div>`;
  st.classList.remove("in");void st.offsetWidth;st.classList.add("in");
  th.querySelectorAll("button").forEach((b,k)=>b.classList.toggle("on",k===cur));
}
th.onclick=e=>{const b=e.target.closest("button");if(b)show(+b.dataset.i)};
addEventListener("keydown",e=>{if(e.key==="ArrowRight")show(cur+1);if(e.key==="ArrowLeft")show(cur-1)});
let x0=0;st.addEventListener("touchstart",e=>{x0=e.touches[0].clientX},{passive:true});
st.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)show(cur+(d<0?1:-1))});
show(0);
