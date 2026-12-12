const m=await (await fetch("data/menu.json")).json();
document.querySelector("#intro").textContent=m.intro;
document.querySelector("#list").innerHTML=m.sections.map(s=>`<section><h2>${s.title}</h2>${s.note?`<p class="note">${s.note}</p>`:""}<div class="cards">${s.items.map(i=>`<article class="card"><header><b>${i.name}</b><i>${i.price}</i></header><p>${i.desc}</p></article>`).join("")}</div></section>`).join("");
