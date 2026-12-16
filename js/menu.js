const m=await (await fetch("data/menu.json?v=12")).json();
const it=i=>`<div class="item"><header><b>${i.name}</b>${i.price?`<i>${i.price}</i>`:""}</header><p>${i.desc}</p></div>`;
document.querySelector("#list").innerHTML=m.sections.map(s=>`<section><h2>${s.title}</h2>${s.note?`<p class="gnote">${s.note}</p>`:""}<div class="duo">${s.columns.map(c=>`<div>${c.title?`<h3>${c.title}</h3>`:""}${c.note?`<p class="note">${c.note}</p>`:""}${c.items.map(it).join("")}</div>`).join("")}</div></section>`).join("");
window.__reveal?.(document.querySelectorAll("#list > section"));
