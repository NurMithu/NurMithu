(()=>{
const btn=document.querySelector(".menu"),nav=document.querySelector("header nav");
btn?.addEventListener("click",()=>{const open=btn.getAttribute("aria-expanded")!=="true";btn.setAttribute("aria-expanded",String(open));nav?.classList.toggle("open",open)});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");btn?.setAttribute("aria-expanded","false")}));
const categoryButtons=[...document.querySelectorAll("[data-filter]")],techButtons=[...document.querySelectorAll("[data-skill]")],cards=[...document.querySelectorAll(".project[data-category]")];
let category="all",technology="";
const status=document.querySelector(".filter-status");
function applyFilters(){let count=0;cards.forEach(card=>{const categoryMatch=category==="all"||card.dataset.category===category;const techs=(card.dataset.tech||"").split(/\\s+/);const techMatch=!technology||techs.includes(technology);const show=categoryMatch&&techMatch;card.hidden=!show;if(show)count++});if(status)status.textContent=count+" project"+(count===1?"":"s")+" shown";}
categoryButtons.forEach(button=>button.addEventListener("click",()=>{category=button.dataset.filter;categoryButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});applyFilters()}));
function chooseTechnology(value){technology=value;techButtons.forEach(item=>{const active=item.dataset.skill===value;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});applyFilters();document.querySelector("#case-studies")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});}
techButtons.forEach(button=>button.addEventListener("click",()=>chooseTechnology(technology===button.dataset.skill?"":button.dataset.skill)));
document.querySelectorAll("[data-skill-link]").forEach(link=>link.addEventListener("click",()=>chooseTechnology(link.dataset.skillLink)));
const els=[...document.querySelectorAll(".reveal")];const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver"in window&&!reduced){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});els.forEach(el=>observer.observe(el));document.querySelectorAll(".projects .project,.method-grid .method-card,.service-grid .service-card,.workflow-steps>div").forEach((el,i)=>el.style.setProperty("--reveal-delay",Math.min(i%6,5)*75+"ms"));}else els.forEach(el=>el.classList.add("visible"));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
applyFilters();
})();
