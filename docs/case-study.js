document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{const el=document.querySelector(a.getAttribute("href"));if(el){e.preventDefault();el.scrollIntoView({behavior:"smooth"})}}));

/* Add a dedicated overlay for animated card borders without replacing
   existing decorative pseudo-elements or left/top accent rules. */
(function(){
  const selectors=[
    ".project",".service-card",".method-card",".toolkit-card",".repo-card",
    ".lab-panel",".explain-card",".insight-card",".skills-explorer",
    ".workflow-panel",".featured-case",".workflow-steps > div",
    ".studio-plan-grid > *",".studio-evidence > *",".decision-story",
    ".decision-story-grid > *",".evaluation-detail-grid > *",
    ".evaluation-figure",".importance-panel",".importance-figure",
    ".coefficient-evidence",".repro-grid > *",".driver-insights > *",
    ".career-history > *",".profile-evidence > *",".credentials > *",
    ".metric",".visual"
  ];
  document.querySelectorAll(selectors.join(",")).forEach(card=>{
    if(card.querySelector(":scope > .portfolio-border-ring")) return;
    const style=getComputedStyle(card);
    if(style.position==="static") card.style.position="relative";
    card.style.isolation="isolate";
    const ring=document.createElement("span");
    ring.className="portfolio-border-ring";
    ring.setAttribute("aria-hidden","true");
    card.appendChild(ring);
  });
})();

