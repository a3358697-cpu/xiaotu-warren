const box=document.querySelector("#list");
if(document.body.dataset.page==="staff.html"){
  const a=await (await fetch("data/staff.json")).json();
  box.innerHTML=a.map(s=>`<article class="card"><div class="ph">${s.img?`<img src="${s.img}" alt="${s.name}">`:""}</div><h3>${s.name}</h3><p>${s.tag}</p></article>`).join("");
}else{
  const m=await (await fetch("data/menu.json")).json();
  box.innerHTML=m.groups.map(g=>`<h2>${g.title}</h2><ul class="menu">${g.items.map(i=>`<li><span>${i}</span><i></i><b>${m.price}</b></li>`).join("")}</ul>`).join("");
}
