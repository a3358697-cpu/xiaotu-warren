import { CONFIG as C } from "../config.js";
const pages=[["index.html","首頁"],["about.html","關於"],["staff.html","店員"],["menu.html","菜單"],["rules.html","須知"],["book.html","預約"],["cancel.html","取消預約"]];
const cur=document.body.dataset.page;
document.title=`${document.title}｜${C.shopName} ${C.subName}`;
document.body.insertAdjacentHTML("afterbegin",`<header><a class="logo" href="index.html">${C.shopName}<small>${C.subName}</small></a><nav>${pages.map(([h,t])=>`<a href="${h}"${h===cur?' class="on"':""}>${t}</a>`).join("")}</nav></header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><span>${C.shopName} ${C.subName}</span><a href="${C.discord}" target="_blank" rel="noopener">加入 Discord</a></footer>`);
