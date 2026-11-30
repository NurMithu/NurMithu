(()=>{
document.documentElement.classList.add("js");
const btn=document.querySelector(".menu"),nav=document.querySelector("header nav");
btn?.addEventListener("click",()=>{const open=btn.getAttribute("aria-expanded")!=="true";btn.setAttribute("aria-expanded",String(open));nav?.classList.toggle("open",open)});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");btn?.setAttribute("aria-expanded","false")}));
const categoryButtons=[...document.querySelectorAll("[data-filter]")],techButtons=[...document.querySelectorAll("[data-skill]")],cards=[...document.querySelectorAll(".project[data-category]")];
let category="all",technology="";
const status=document.querySelector(".filter-status");
function applyFilters(){let count=0;cards.forEach(card=>{const categoryMatch=category==="all"||card.dataset.category===category;const techs=(card.dataset.tech||"").split(/\s+/);const techMatch=!technology||techs.includes(technology);const show=categoryMatch&&techMatch;card.hidden=!show;if(show)count++});if(status)status.textContent=count+" project"+(count===1?"":"s")+" shown";}
categoryButtons.forEach(button=>button.addEventListener("click",()=>{category=button.dataset.filter;categoryButtons.forEach(item=>{const active=item===button;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});applyFilters()}));
function chooseTechnology(value){technology=value;techButtons.forEach(item=>{const active=item.dataset.skill===value;item.classList.toggle("active",active);item.setAttribute("aria-pressed",String(active))});applyFilters();document.querySelector("#case-studies")?.scrollIntoView({behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"});}
techButtons.forEach(button=>button.addEventListener("click",()=>chooseTechnology(technology===button.dataset.skill?"":button.dataset.skill)));
document.querySelectorAll("[data-skill-link]").forEach(link=>link.addEventListener("click",()=>chooseTechnology(link.dataset.skillLink)));
const els=[...document.querySelectorAll(".reveal")];const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver"in window&&!reduced){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -35px 0px"});els.forEach(el=>observer.observe(el));document.querySelectorAll(".projects .project,.method-grid .method-card,.service-grid .service-card,.workflow-steps>div").forEach((el,i)=>el.style.setProperty("--reveal-delay",Math.min(i%6,5)*75+"ms"));}else els.forEach(el=>el.classList.add("visible"));

const labData={
 forecast:{kicker:"RETAIL FORECASTING · XGBOOST",title:"Model performance and feature contribution",description:"Chronological holdout evaluation and feature-importance outputs from the Rossmann sales forecasting repository.",metric:"R² 0.926",detail:"100-store reproducible subset · 42-day holdout",one:"https://raw.githubusercontent.com/NurMithu/sales-forecasting-rossmann/main/outputs/model_comparison.png",alt1:"Rossmann forecasting model comparison chart",cap1:"Model comparison · repository output",two:"https://raw.githubusercontent.com/NurMithu/sales-forecasting-rossmann/main/outputs/feature_importance.png",alt2:"Rossmann forecasting feature importance chart",cap2:"Feature importance · repository output",case:"projects/retail-sales-forecasting/",source:"https://github.com/NurMithu/sales-forecasting-rossmann",demo:"https://sales-forecasting-rossmann-2vkhappr8sgdidmbvkorvl.streamlit.app/"},
 sentiment:{kicker:"NLP · CUSTOMER FEEDBACK",title:"Class distribution and model comparison",description:"Repository-generated sentiment analysis outputs showing class distribution and model comparison for the six-airline Twitter feedback dataset.",metric:"0.713 macro F1",detail:"Three-class classification · Logistic Regression",one:"https://raw.githubusercontent.com/NurMithu/sentiment-analysis/main/outputs/sentiment_distribution.png",alt1:"Customer sentiment class distribution",cap1:"Sentiment class distribution",two:"https://raw.githubusercontent.com/NurMithu/sentiment-analysis/main/outputs/model_comparison.png",alt2:"Sentiment model comparison chart",cap2:"Model comparison · repository output",case:"projects/customer-sentiment/",source:"https://github.com/NurMithu/sentiment-analysis",demo:"https://sentiment-analysis-ytcvdn7yhftrexed7yoczj.streamlit.app/"}
};
document.querySelectorAll("[data-lab]").forEach(button=>button.addEventListener("click",()=>{
 const d=labData[button.dataset.lab];if(!d)return;
 document.querySelectorAll("[data-lab]").forEach(b=>{const active=b===button;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});
 document.getElementById("lab-kicker").textContent=d.kicker;
 document.getElementById("lab-title").textContent=d.title;
 document.getElementById("lab-description").textContent=d.description;
 document.getElementById("lab-metric").innerHTML=d.metric+" <small>"+d.detail+"</small>";
 const one=document.getElementById("lab-image-one"),two=document.getElementById("lab-image-two");
 one.src=d.one;one.alt=d.alt1;two.src=d.two;two.alt=d.alt2;
 document.getElementById("lab-caption-one").textContent=d.cap1;
 document.getElementById("lab-caption-two").textContent=d.cap2;
 document.getElementById("lab-case").href=d.case;
 document.getElementById("lab-source").href=d.source;
 const demo=document.getElementById("lab-demo");demo.href=d.demo;demo.hidden=!d.demo;
}));

const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();
applyFilters();

/* Hero animation: a restrained neural network with data signals moving through model layers. */
const networkCanvas=document.querySelector(".network-canvas");
if(networkCanvas){
 const host=networkCanvas.parentElement,ctx=networkCanvas.getContext("2d");
 const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)");
 const motionOK=!reduceMotion.matches;
 let width=0,height=0,raf=0,visible=false,last=0,nodes=[],edges=[];
 const layerSizes=[4,5,5,4,3];
 const colors={wire:"rgba(49,91,77,.17)",wireStrong:"rgba(49,91,77,.32)",node:"rgba(49,91,77,.72)",signal:"rgba(190,151,99,.96)",halo:"rgba(190,151,99,.13)"};
 const build=()=>{
  const rect=host.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,1.7);
  width=Math.max(1,rect.width);height=Math.max(1,rect.height);
  networkCanvas.width=Math.round(width*dpr);networkCanvas.height=Math.round(height*dpr);
  ctx.setTransform(dpr,0,0,dpr,0,0);
  nodes=[];edges=[];
  const left=width<600?.035:.025,right=width<600?.965:.975;
  layerSizes.forEach((count,layer)=>{
   const x=left+(right-left)*layer/(layerSizes.length-1);
   for(let index=0;index<count;index++){
    const spacing=Math.min(47,height*.105);
    nodes.push({x,y:height*.5+(index-(count-1)/2)*spacing,layer,index,phase:layer*1.7+index*2.1});
   }
  });
  for(let layer=0;layer<layerSizes.length-1;layer++){
   const from=nodes.filter(n=>n.layer===layer),to=nodes.filter(n=>n.layer===layer+1);
   from.forEach((a,ai)=>to.forEach((b,bi)=>{
    edges.push({a,b,phase:(ai*7+bi*11+layer*5)%23/23,emphasis:(ai+bi+layer)%7===0});
   }));
  }
  render(0,true);
 };
 const render=(time,still=false)=>{
  ctx.clearRect(0,0,width,height);
  // Fine, low-contrast technical grid gives the visual depth without competing with the portrait.
  ctx.save();ctx.strokeStyle="rgba(65,100,81,.045)";ctx.lineWidth=1;
  const step=34;
  for(let x=step;x<width;x+=step){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,height);ctx.stroke();}
  for(let y=step;y<height;y+=step){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(width,y);ctx.stroke();}
  ctx.restore();
  edges.forEach(edge=>{
   const {a,b,phase,emphasis}=edge;
   const bend=(b.x-a.x)*.13;
   ctx.beginPath();ctx.moveTo(a.x,a.y);
   ctx.bezierCurveTo(a.x+bend,a.y,b.x-bend,b.y,b.x,b.y);
   ctx.strokeStyle=emphasis?colors.wireStrong:colors.wire;ctx.lineWidth=emphasis?1.25:.8;ctx.stroke();
   if(motionOK&&!still){
    const p=(time*.000085+phase)%1;
    const inv=1-p;
    const x=inv*inv*inv*a.x+3*inv*inv*p*(a.x+bend)+3*inv*p*p*(b.x-bend)+p*p*p*b.x;
    const y=inv*inv*inv*a.y+3*inv*inv*p*a.y+3*inv*p*p*b.y+p*p*p*b.y;
    ctx.beginPath();ctx.arc(x,y,emphasis?2.25:1.55,0,Math.PI*2);ctx.fillStyle=colors.signal;ctx.fill();
    if(emphasis){ctx.beginPath();ctx.arc(x,y,6,0,Math.PI*2);ctx.fillStyle=colors.halo;ctx.fill();}
   }
  });
  nodes.forEach(node=>{
   const wave=motionOK&&!still?(Math.sin(time*.00125+node.phase)+1)*.5:0;
   if(wave>.76){
    ctx.beginPath();ctx.arc(node.x,node.y,8+wave*5,0,Math.PI*2);
    ctx.strokeStyle="rgba(190,151,99,.23)";ctx.lineWidth=1;ctx.stroke();
   }
   ctx.beginPath();ctx.arc(node.x,node.y,2.5+wave*.65,0,Math.PI*2);
   ctx.fillStyle=colors.node;ctx.fill();
   ctx.beginPath();ctx.arc(node.x,node.y,5.3+wave,0,Math.PI*2);
   ctx.strokeStyle="rgba(49,91,77,.12)";ctx.lineWidth=.8;ctx.stroke();
  });
 };
 const tick=time=>{if(!visible||!motionOK)return;if(time-last>30){render(time);last=time;}raf=requestAnimationFrame(tick);};
 const start=()=>{cancelAnimationFrame(raf);if(visible&&motionOK)raf=requestAnimationFrame(tick);};
 if("IntersectionObserver"in window){
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else cancelAnimationFrame(raf);},{threshold:.04});
  observer.observe(host);
 }else{visible=true;start();}
 window.addEventListener("resize",build,{passive:true});
 reduceMotion.addEventListener?.("change",event=>{if(event.matches){cancelAnimationFrame(raf);render(0,true);}else start();});
 build();
}
const churnInputs=[["Age","churn-age",0.126289],["Income","churn-income",0.206001],["Subscription tenure","churn-tenure",-0.150841],["Service calls","churn-calls",1.011508],["Satisfaction","churn-rating",-0.685472]];
const churnSelects=[["Gender","churn-gender"],["Region","churn-region"],["Payment method","churn-payment"]];
const churnOdds=document.getElementById("churn-odds"),churnCopy=document.getElementById("churn-odds-copy"),churnList=document.getElementById("churn-contributions");
function updateChurnExplorer(){
 if(!churnOdds||!churnList)return;
 const contributions=[];
 churnInputs.forEach(([name,id,coef])=>{const input=document.getElementById(id);if(!input)return;const z=Number(input.value);const value=z*coef;const out=document.getElementById(id+"-value");if(out)out.textContent=(z>0?"+":"")+z.toFixed(1)+" SD";contributions.push([name,value]);});
 churnSelects.forEach(([name,id])=>{const el=document.getElementById(id);if(el)contributions.push([name,Number(el.value)]);});
 const total=contributions.reduce((sum,item)=>sum+item[1],0);
 const multiplier=Math.exp(Math.max(-20,Math.min(20,total)));
 churnOdds.innerHTML=multiplier.toFixed(2)+"<span>×</span>";
 const pct=(multiplier-1)*100;
 churnCopy.textContent=multiplier>=1?"Relative churn odds are "+multiplier.toFixed(2)+"× the reference profile ("+pct.toFixed(0)+"% higher).":"Relative churn odds are "+multiplier.toFixed(2)+"× the reference profile ("+Math.abs(pct).toFixed(0)+"% lower).";
 const active=contributions.filter(item=>Math.abs(item[1])>0.00001);
 const risk=active.filter(item=>item[1]>0).sort((a,b)=>b[1]-a[1])[0];
 const protective=active.filter(item=>item[1]<0).sort((a,b)=>a[1]-b[1])[0];
 const riskNode=document.getElementById("churn-risk-driver"),protectiveNode=document.getElementById("churn-protective-driver");
 if(riskNode)riskNode.textContent=risk?risk[0]+" · +"+risk[1].toFixed(3):"No positive contribution";
 if(protectiveNode)protectiveNode.textContent=protective?protective[0]+" · "+protective[1].toFixed(3):"No negative contribution";
 churnList.innerHTML="";
 const maxAbs=Math.max(0.00001,...active.map(item=>Math.abs(item[1])));
 active.sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).forEach(([name,value])=>{
  const row=document.createElement("div");row.className="contribution-row";
  const label=document.createElement("span");label.textContent=name;
  const amount=document.createElement("b");amount.className=value>0?"positive":"negative";amount.textContent=(value>0?"+":"")+value.toFixed(3);
  const track=document.createElement("div");track.className="contribution-track";
  track.setAttribute("role","meter");track.setAttribute("aria-label",name+" relative log-odds contribution");
  track.setAttribute("aria-valuemin","0");track.setAttribute("aria-valuemax","100");
  const fill=document.createElement("i");fill.className="contribution-fill "+(value>0?"risk-up":"protective");
  const magnitude=Math.round(Math.abs(value)/maxAbs*100);fill.style.width=magnitude+"%";
  track.setAttribute("aria-valuenow",String(magnitude));track.append(fill);
  row.append(label,amount,track);churnList.append(row);
 });
 if(!churnList.children.length){const p=document.createElement("p");p.textContent="Reference profile: all standardized numeric features are at the training average, with baseline categories.";p.style.cssText="font-size:11px;color:#77847a";churnList.append(p);}
}
[...churnInputs.map(x=>x[1]),...churnSelects.map(x=>x[1])].forEach(id=>document.getElementById(id)?.addEventListener("input",updateChurnExplorer));
document.getElementById("churn-reset")?.addEventListener("click",()=>{churnInputs.forEach(([,id])=>{const el=document.getElementById(id);if(el)el.value="0";});churnSelects.forEach(([,id])=>{const el=document.getElementById(id);if(el)el.selectedIndex=0;});updateChurnExplorer();});
document.querySelectorAll("[data-churn-preset]").forEach(button=>button.addEventListener("click",()=>{
 const preset=button.dataset.churnPreset;
 const values=preset==="service-friction"?{"churn-age":0,"churn-income":0,"churn-tenure":-0.75,"churn-calls":1.5,"churn-rating":-1}:{"churn-age":0,"churn-income":0,"churn-tenure":1,"churn-calls":-1,"churn-rating":1};
 Object.entries(values).forEach(([id,value])=>{const el=document.getElementById(id);if(el)el.value=String(value);});
 churnSelects.forEach(([,id])=>{const el=document.getElementById(id);if(el)el.selectedIndex=0;});
 updateChurnExplorer();
}));
updateChurnExplorer();


})();