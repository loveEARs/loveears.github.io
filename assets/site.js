"use strict";
const menu=document.querySelector(".menu-toggle");
if(menu)menu.addEventListener("click",()=>{const nav=document.getElementById("nav");const expanded=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(expanded));});
const search=document.getElementById("pub-search"),year=document.getElementById("pub-year");
if(search && year){const rows=[...document.querySelectorAll(".publication")];function filter(){const terms=search.value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);let count=0;for(const row of rows){const match=(!year.value||row.dataset.year===year.value)&&terms.every(t=>row.textContent.toLocaleLowerCase().includes(t));row.hidden=!match;if(match)count++;}document.getElementById("pub-count").textContent=count+" publication"+(count===1?"":"s");document.getElementById("no-pubs").hidden=count!==0;}search.addEventListener("input",filter);year.addEventListener("change",filter);}

const moreNav=document.querySelector(".more-nav");
if(moreNav){
 document.addEventListener("click",event=>{if(moreNav.open&&!moreNav.contains(event.target))moreNav.open=false;});
 document.addEventListener("keydown",event=>{if(event.key==="Escape"&&moreNav.open){moreNav.open=false;moreNav.querySelector("summary").focus();}});
}
