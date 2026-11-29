(() => {
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];

  // Scroll reveal
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {threshold: 0.12});
  $$('.reveal').forEach(el => observer.observe(el));

  // Cursor light
  const glow = $('.cursor-glow');
  window.addEventListener('pointermove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  }, {passive:true});

  // Magnetic buttons
  $$('.magnetic').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width/2) * .12;
      const y = (e.clientY - r.top - r.height/2) * .12;
      el.style.transform = 'translate(' + x + 'px,' + y + 'px)';
    });
    el.addEventListener('pointerleave', () => el.style.transform = '');
  });

  // Mobile menu
  const menu = $('.menu');
  const links = $('.nav-links');
  menu?.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    if (open) {
      Object.assign(links.style, {
        display:'flex', position:'absolute', top:'76px', left:'0', right:'0',
        padding:'22px', background:'rgba(7,9,13,.96)', flexDirection:'column', gap:'20px',
        borderBottom:'1px solid rgba(255,255,255,.1)'
      });
    } else links.style.display = '';
  });
  $$('.nav-links a').forEach(a => a.addEventListener('click', () => { links.classList.remove('open'); links.style.display=''; }));

  // Lightweight interactive particle/data field — intentionally no WebGL dependency.
  const canvas = $('#hero-canvas');
  const ctx = canvas?.getContext('2d');
  if (canvas && ctx) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w=0,h=0,dpr=1,points=[];
    const count = Math.min(70, Math.floor(window.innerWidth/18));

    function resize(){
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w*dpr; canvas.height = h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    }
    function seed(){
      points = Array.from({length:count},()=>({
        x:Math.random()*w,y:Math.random()*h,
        vx:(Math.random()-.5)*.18,vy:(Math.random()-.5)*.18,
        r:Math.random()*1.5+.3
      }));
    }
    function draw(){
      ctx.clearRect(0,0,w,h);
      for(let i=0;i<points.length;i++){
        const p=points[i]; p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle='rgba(183,255,60,.35)';ctx.fill();
        for(let j=i+1;j<points.length;j++){
          const q=points[j],dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy);
          if(d<125){
            ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);
            ctx.strokeStyle='rgba(124,92,255,'+(0.11*(1-d/125))+')';ctx.stroke();
          }
        }
      }
      if(!reduced) requestAnimationFrame(draw);
    }
    window.addEventListener('resize',()=>{resize();seed();},{passive:true});
    resize();seed();draw();
  }

  // Rive runtime is loaded so a future custom .riv hero can be swapped in without changing the page architecture.
  // The current hero uses a lightweight canvas scene for zero-asset GitHub Pages deployment.
  window.NurPortfolio = { riveReady: !!window.rive };
})();

/* V2 interaction system */
(() => {
  const ring = document.querySelector('.cursor-ring');
  const progress = document.querySelector('.scroll-progress');
  if (ring) window.addEventListener('pointermove', e => {
    ring.style.left=e.clientX+'px'; ring.style.top=e.clientY+'px';
  }, {passive:true});
  document.querySelectorAll('a,button,.project').forEach(el=>{
    el.addEventListener('mouseenter',()=>{if(ring){ring.style.width='48px';ring.style.height='48px';ring.style.borderColor='rgba(183,255,60,.95)'}});
    el.addEventListener('mouseleave',()=>{if(ring){ring.style.width='28px';ring.style.height='28px';ring.style.borderColor='rgba(183,255,60,.6)'}});
  });
  const updateProgress=()=>{const d=document.documentElement;const max=d.scrollHeight-innerHeight;progress.style.width=(max?scrollY/max*100:0)+'%'};
  addEventListener('scroll',updateProgress,{passive:true}); updateProgress();

  const cases={
    churn:{title:'Customer Churn & Lifetime Value',summary:'Predict who is likely to leave, estimate customer value and turn the model into a practical retention signal.',metrics:[['ROC AUC','0.789'],['Decision','Retention'],['Models','LR + CLV']],flow:[['01','FRAME','Which customers should the business contact first?'],['02','MODEL','Churn probability plus customer lifetime value.'],['03','EVALUATE','Compare against a baseline and choose a business-aware threshold.'],['04','ACT','Prioritize outreach where expected value justifies the effort.']],repo:'https://github.com/NurMithu/Zephyr_Retail_Churn_CLV_Analysis'},
    forecast:{title:'Retail Sales Forecasting',summary:'Forecast daily sales across a large store network while respecting time and avoiding future-data leakage.',metrics:[['R²','0.926'],['Stores','1,115+'],['Gain','~40% RMSPE']],flow:[['01','FRAME','Forecast demand for operational planning.'],['02','VALIDATE','Use a time-based holdout instead of random splitting.'],['03','MODEL','Compare linear, tree-based and boosting approaches.'],['04','DELIVER','Surface forecasts and promotion insights in a usable app.']],repo:'https://github.com/NurMithu/sales-forecasting-rossmann'},
    fraud:{title:'Credit Card Fraud Detection',summary:'Detect rare fraudulent transactions where false alarms are costly and accuracy alone is misleading.',metrics:[['Precision','85%'],['Recall','85%'],['Fraud','<1%']],flow:[['01','FRAME','Catch rare fraud without overwhelming analysts.'],['02','BALANCE','Handle extreme class imbalance explicitly.'],['03','MODEL','Compare supervised models with label-free anomaly detection.'],['04','DECIDE','Optimize the operating point around precision and recall.']],repo:'https://github.com/NurMithu/fraud-detection'},
    sentiment:{title:'Customer Sentiment Analysis',summary:'Turn unstructured customer language into measurable sentiment and root-cause signals.',metrics:[['Macro F1','0.714'],['Baseline','0.513'],['Lift','~39%']],flow:[['01','FRAME','Understand what customers are unhappy about.'],['02','TEXT','Transform language into machine-readable signals.'],['03','CLASSIFY','Compare a simple baseline with trained classifiers.'],['04','EXPLAIN','Group complaints into themes a business can act on.']],repo:'https://github.com/NurMithu/sentiment-analysis'}
  };
  const modal=document.getElementById('case-modal'), title=document.getElementById('case-title'), summary=document.getElementById('case-summary'), metrics=document.getElementById('case-metrics'), flow=document.getElementById('case-flow'), repo=document.getElementById('case-repo');
  const openCase=id=>{
    const c=cases[id]; if(!c)return;
    title.textContent=c.title;summary.textContent=c.summary;repo.href=c.repo;
    metrics.innerHTML=c.metrics.map(x=>'<div class="case-metric"><span>'+x[0]+'</span><strong>'+x[1]+'</strong></div>').join('');
    flow.innerHTML=c.flow.map(x=>'<div class="flow-row"><span>'+x[0]+'</span><div><strong>'+x[1]+'</strong><p>'+x[2]+'</p></div></div>').join('');
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';
  };
  const closeCase=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow=''};
  document.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>openCase(b.dataset.case)));
  document.querySelectorAll('[data-close-case]').forEach(b=>b.addEventListener('click',closeCase));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCase()});

  // Interactive model field
  const c=document.getElementById('lab-canvas'), v=document.getElementById('lab-value'), stage=document.getElementById('lab-stage');
  if(c&&stage){
    const x=c.getContext('2d'); let w=0,h=0,dpr=1,mouse={x:.5,y:.5},pts=[];
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize=()=>{dpr=Math.min(devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=w*dpr;c.height=h*dpr;x.setTransform(dpr,0,0,dpr,0,0);pts=Array.from({length:65},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.35,vy:(Math.random()-.5)*.35}))};
    stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width;mouse.y=(e.clientY-r.top)/r.height});
    const draw=()=>{
      x.clearRect(0,0,w,h);
      const mx=mouse.x*w,my=mouse.y*h;
      for(let i=0;i<pts.length;i++){
        const p=pts[i];p.x+=p.vx;p.y+=p.vy;
        if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
        const md=Math.hypot(p.x-mx,p.y-my); if(md<180){p.x+=(mx-p.x)*.0008;p.y+=(my-p.y)*.0008}
        x.beginPath();x.arc(p.x,p.y,1.3,0,Math.PI*2);x.fillStyle='rgba(183,255,60,.5)';x.fill();
        for(let j=i+1;j<pts.length;j++){const q=pts[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<100){x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.strokeStyle='rgba(124,92,255,'+(0.12*(1-d/100))+')';x.stroke()}}
      }
      const score=(0.72+mouse.x*.12+Math.sin(Date.now()/1400)*.006).toFixed(3);v.textContent=score;
      if(!reduced)requestAnimationFrame(draw);
    };
    addEventListener('resize',resize,{passive:true});resize();draw();
  }
})();
