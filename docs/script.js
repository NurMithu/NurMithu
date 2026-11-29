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
  $('.reveal').forEach(el => observer.observe(el));
  // Hide reveal elements only after the observer is ready. This prevents
  // content from disappearing if a browser blocks or delays the animation API.
  document.documentElement.classList.add('js-reveal');
  window.setTimeout(() => {
    $('.reveal:not(.visible)').forEach(el => el.classList.add('visible'));
  }, 2200);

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


/* V3 — tilt, active navigation, counters and scroll-driven decision engine */
(() => {
  const cards=document.querySelectorAll('.tilt-card');
  cards.forEach(card=>{
    card.addEventListener('pointermove',e=>{
      const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
      card.style.transform='perspective(1100px) rotateX('+(-y*3.5)+'deg) rotateY('+(x*4)+'deg) translateY(-3px)';
    });
    card.addEventListener('pointerleave',()=>card.style.transform='');
  });

  const sections=[...document.querySelectorAll('main section[id]')], nav=[...document.querySelectorAll('.nav-links a')];
  const io=new IntersectionObserver(entries=>entries.forEach(e=>{
    if(e.isIntersecting) nav.forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id));
  }),{rootMargin:'-40% 0px -45% 0px',threshold:0});
  sections.forEach(s=>io.observe(s));

  const engine=document.getElementById('engine');
  if(engine){
    const canvas=document.getElementById('engine-canvas'),ctx=canvas.getContext('2d');
    const label=document.getElementById('engine-stage-label'),copy=document.getElementById('engine-stage-copy');
    const ml=document.getElementById('engine-metric-label'),mv=document.getElementById('engine-metric-value'),bar=document.querySelector('.engine-progress span');
    const stages=[
      ['01 / FRAME','Start with the business decision, not the algorithm.','QUESTION','What should we predict?'],
      ['02 / UNDERSTAND','Turn messy raw data into reliable signals without leaking the future.','DATA QUALITY','Leakage · Missingness · Bias'],
      ['03 / MODEL','Build a baseline, then prove the improvement.','MODEL','Baseline → Challenger'],
      ['04 / EVALUATE','Choose the metric and threshold that match the cost of being wrong.','METRIC','ROC AUC · Recall · Precision'],
      ['05 / ACT','Deliver a result someone can actually use.','OUTCOME','Decision → Workflow']
    ];
    const particles=Array.from({length:90},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00035,vy:(Math.random()-.5)*.00035}));
    let last=-1;
    function resize(){const d=Math.min(devicePixelRatio||1,2),w=canvas.clientWidth,h=canvas.clientHeight;canvas.width=w*d;canvas.height=h*d;ctx.setTransform(d,0,0,d,0,0)}
    function render(progress){
      const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);
      const cx=w*.5,cy=h*.48;
      const radius=Math.min(w,h)*(.14+.13*progress);
      ctx.beginPath();ctx.arc(cx,cy,radius,0,Math.PI*2);ctx.strokeStyle='rgba(183,255,60,.22)';ctx.lineWidth=1;ctx.stroke();
      for(let i=0;i<particles.length;i++){
        const p=particles[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1;
        const px=p.x*w,py=p.y*h,d=Math.hypot(px-cx,py-cy);
        if(d<radius*2.3){
          ctx.beginPath();ctx.arc(px,py,1.2+(1-progress)*.7,0,Math.PI*2);ctx.fillStyle='rgba(183,255,60,'+(.22+.35*(1-d/(radius*2.3)))+')';ctx.fill();
        }
      }
      const nodes=5;
      for(let i=0;i<nodes;i++){
        const a=(i/nodes)*Math.PI*2+progress*1.4,rx=radius*1.35,ry=radius*.58;
        const x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry;
        ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x,y);ctx.strokeStyle='rgba(124,92,255,.18)';ctx.stroke();
        ctx.beginPath();ctx.arc(x,y,4,0,Math.PI*2);ctx.fillStyle='#b7ff3c';ctx.fill();
      }
    }
    function update(){
      const r=engine.getBoundingClientRect(), total=engine.offsetHeight-innerHeight;
      const p=Math.max(0,Math.min(1,-r.top/total)), raw=p*5, idx=Math.min(4,Math.floor(raw)), local=raw-idx;
      const s=stages[idx];
      if(idx!==last){label.textContent=s[0];copy.style.opacity='0';mv.style.opacity='0';setTimeout(()=>{copy.textContent=s[1];ml.textContent=s[2];mv.textContent=s[3];copy.style.opacity='1';mv.style.opacity='1'},120);last=idx}
      bar.style.width=((p)*100)+'%';render(p);
    }
    resize();update();addEventListener('resize',()=>{resize();update()},{passive:true});addEventListener('scroll',update,{passive:true});
  }
})();


/* V4 — micro visualizations and magnetic interactions */
(() => {
  document.querySelectorAll('.button,.contact-email').forEach(el=>{
    el.addEventListener('pointermove',e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)*.12,y=(e.clientY-r.top-r.height/2)*.12;el.style.transform='translate('+x+'px,'+y+'px)'});
    el.addEventListener('pointerleave',()=>el.style.transform='');
  });
  const cvs=document.querySelectorAll('.mini-chart');
  cvs.forEach((canvas,ci)=>{
    const ctx=canvas.getContext('2d');let w,h,dpr;
    const resize=()=>{dpr=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
    const draw=()=>{
      ctx.clearRect(0,0,w,h);const pts=[];const n=ci===1?8:28;
      for(let i=0;i<n;i++){const x=30+(w-60)*(i/(n-1));let y;
        if(ci===0)y=h*.48+Math.sin(i*.48)*h*.12-(i/n)*h*.2;
        else if(ci===1)y=h*.72-(i%5)*h*.065-(i%2)*h*.05;
        else y=h*.55-Math.sin(i*1.7)*h*.14-(i/n)*h*.18;
        pts.push([x,y]);
      }
      if(ci===2){for(let i=0;i<45;i++){const x=35+Math.random()*(w-70),y=h*.75-Math.random()*h*.45*(x/w);ctx.beginPath();ctx.arc(x,y,2,0,Math.PI*2);ctx.fillStyle='rgba(183,255,60,.45)';ctx.fill()}}
      else {ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.strokeStyle='rgba(183,255,60,.72)';ctx.lineWidth=1.5;ctx.stroke();pts.forEach(p=>{ctx.beginPath();ctx.arc(...p,2,0,Math.PI*2);ctx.fillStyle='#b7ff3c';ctx.fill()})}
    };
    resize();draw();addEventListener('resize',()=>{resize();draw()},{passive:true});
  });
})();


/* V5 — living data intelligence system */
(() => {
  const shell=document.getElementById('intelligence-shell');
  const canvas=document.getElementById('intelligence-canvas');
  if(!shell||!canvas)return;
  const ctx=canvas.getContext('2d');
  const status=document.getElementById('intel-status');
  const score=document.getElementById('intel-score');
  const readoutLabel=document.getElementById('intel-readout-label');
  const readoutValue=document.getElementById('intel-readout-value');
  const nodes=[...shell.querySelectorAll('.intel-node')];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const stages=[
    ['01 / DATA','DATA QUALITY','Clean → structured'],
    ['02 / SIGNAL','FEATURE QUALITY','Relevant → measurable'],
    ['03 / MODEL','MODEL HEALTH','Baseline → challenger'],
    ['04 / DECISION','BUSINESS ACTION','Prediction → workflow']
  ];
  let w=0,h=0,dpr=1,mouse={x:.5,y:.5},t=0;
  const particles=Array.from({length:85},()=>({x:Math.random(),y:Math.random(),vx:(Math.random()-.5)*.00025,vy:(Math.random()-.5)*.00025}));
  function resize(){dpr=Math.min(devicePixelRatio||1,2);w=canvas.clientWidth;h=canvas.clientHeight;canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)}
  shell.addEventListener('pointermove',e=>{const r=shell.getBoundingClientRect();mouse.x=(e.clientX-r.left)/r.width;mouse.y=(e.clientY-r.top)/r.height});
  shell.addEventListener('pointerleave',()=>{mouse.x=.5;mouse.y=.5});
  function draw(){
    t+=.01;ctx.clearRect(0,0,w,h);
    const cx=w*(.5+(mouse.x-.5)*.05),cy=h*(.48+(mouse.y-.5)*.04);
    particles.forEach((p,i)=>{
      p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>1)p.vx*=-1;if(p.y<0||p.y>1)p.vy*=-1;
      const px=p.x*w,py=p.y*h,dist=Math.hypot(px-cx,py-cy);
      if(dist<240){ctx.beginPath();ctx.arc(px,py,1.2,0,Math.PI*2);ctx.fillStyle='rgba(183,255,60,'+(0.18+.25*(1-dist/240))+')';ctx.fill()}
      for(let j=i+1;j<particles.length;j++){const q=particles[j],d=Math.hypot(px-q.x*w,py-q.y*h);if(d<92){ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(q.x*w,q.y*h);ctx.strokeStyle='rgba(124,92,255,'+(.08*(1-d/92))+')';ctx.stroke()}}
    });
    const anchors=[[.14,.28],[.34,.65],[.66,.28],[.86,.62]];
    ctx.lineWidth=1;
    anchors.forEach((a,i)=>{const x=w*a[0],y=h*a[1];ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(x,y);ctx.strokeStyle='rgba(183,255,60,.12)';ctx.stroke();ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fillStyle='rgba(183,255,60,.7)';ctx.fill()});
    const active=Math.min(3,Math.floor((mouse.x+.18)*4));
    nodes.forEach((n,i)=>n.classList.toggle('active',i===active));
    const s=stages[active];status.textContent=s[0];readoutLabel.textContent=s[1];readoutValue.textContent=s[2];
    score.textContent=(0.735+mouse.x*.105+Math.sin(t)*.004).toFixed(3);
    if(!reduced)requestAnimationFrame(draw);
  }
  addEventListener('resize',resize,{passive:true});resize();draw();
})();


/* V9 — immersive case study controller */
(() => {
  const modal=document.getElementById('case-modal');
  if(!modal)return;
  const title=document.getElementById('case-title'),summary=document.getElementById('case-summary');
  const metrics=document.getElementById('case-metrics'),flow=document.getElementById('case-flow'),repo=document.getElementById('case-repo');
  const storyTitle=document.getElementById('case-story-title'),storyCopy=document.getElementById('case-story-copy'),storyKicker=document.getElementById('case-story-kicker'),storyPoints=document.getElementById('case-story-points');
  const next=document.getElementById('case-next'),no=document.getElementById('case-no'),stack=document.getElementById('case-stack'),focus=document.getElementById('case-focus');
  const value=document.getElementById('case-visual-value'),label=document.getElementById('case-visual-label'),sub=document.getElementById('case-visual-sub');
  const canvas=document.getElementById('case-canvas'),ctx=canvas?.getContext('2d');
  const cases={
    churn:{no:'01',title:'Customer Churn & Lifetime Value',summary:'Predict who is likely to leave, understand the drivers and connect risk with customer value so retention effort can be prioritized.',stack:'PYTHON · SCIKIT-LEARN · CLV',focus:'RETENTION DECISION',visual:['RISK','0.789','ROC AUC'],metrics:[['MODEL PERFORMANCE','ROC AUC 0.789'],['BUSINESS LENS','Retention + CLV'],['CORE STACK','Python · sklearn']],stories:{
      problem:['BUSINESS PROBLEM','Which customers deserve attention before they leave?',['Churn risk','Customer value','Prioritization']],
      method:['ANALYTICAL METHOD','Build a baseline, test the signal and keep the output interpretable enough to support action.',['EDA → features','Baseline → model','Risk ranking']],
      evidence:['MODEL EVIDENCE','ROC AUC 0.789 is the reported model result. The important question is how that probability should be used, not simply whether a score is high.',['ROC AUC','Validation','Risk score']],
      decision:['DECISION LAYER','Combine churn probability with customer value to identify where retention outreach may be worth the effort.',['Risk × value','Targeted outreach','Measure lift']]
    },next:'Connect churn probability + CLV to a retention campaign and measure incremental lift.',flow:[['01','FRAME','Define the retention decision and success metric.'],['02','UNDERSTAND','Inspect customer behavior, value and potential leakage.'],['03','MODEL','Build and compare predictive churn models.'],['04','ACT','Prioritize customers using risk and business value.']],repo:'https://github.com/NurMithu/churn-prediction'}},
    forecast:{no:'02',title:'Retail Sales Forecasting',summary:'Forecast demand across 1,115+ stores while preserving temporal integrity and making promotion effects useful for planning.',stack:'PYTHON · XGBOOST · STREAMLIT',focus:'PLANNING DECISION',visual:['FORECAST','0.926','R²'],metrics:[['MODEL PERFORMANCE','R² 0.926'],['COVERAGE','1,115+ stores'],['VALIDATION','Time-based holdout']],stories:{
      problem:['BUSINESS PROBLEM','How much demand should the team plan for next?',['Demand','Store variation','Promotions']],
      method:['ANALYTICAL METHOD','Use time-aware validation and compare a baseline with stronger tree-based and boosting approaches.',['Temporal split','Feature signals','Model comparison']],
      evidence:['MODEL EVIDENCE','R² 0.926 is the reported result. The critical control is avoiding future information leaking into the training process.',['R² 0.926','Time holdout','No leakage']],
      decision:['DECISION LAYER','Turn forecasts into a planning cadence with promotion and operational context visible to the team.',['Forecast range','Promotion effect','Planning']]
    },next:'Operationalize forecasts into planning cadence, inventory decisions and promotion scenarios.',flow:[['01','FRAME','Define the forecast horizon and planning use case.'],['02','VALIDATE','Use a time-based holdout instead of random splitting.'],['03','MODEL','Compare baseline, tree-based and boosting approaches.'],['04','DELIVER','Surface forecasts and promotion insights in a usable app.']],repo:'https://github.com/NurMithu/sales-forecasting-rossmann'}},
    fraud:{no:'03',title:'Credit Card Fraud Detection',summary:'Detect rare fraudulent transactions where false alarms are costly and accuracy alone can hide the real operating problem.',stack:'PYTHON · IMBALANCED ML · ANOMALY',focus:'RISK DECISION',visual:['FRAUD','85%','PRECISION'],metrics:[['OPERATING POINT','85% precision / 85% recall'],['CLASS IMBALANCE','Fraud <1%'],['DETECTION','Supervised + anomaly']],stories:{
      problem:['BUSINESS PROBLEM','How do we catch rare fraud without overwhelming investigators?',['Rare events','False alarms','Missed fraud']],
      method:['ANALYTICAL METHOD','Treat class imbalance explicitly and compare supervised detection with label-free anomaly approaches.',['Imbalance','SMOTE','Anomaly detection']],
      evidence:['MODEL EVIDENCE','The reported operating point is 85% precision at 85% recall. This is more decision-relevant than headline accuracy for a rare-event problem.',['Precision','Recall','Operating point']],
      decision:['DECISION LAYER','Set the alert threshold around investigation capacity and the financial cost of false negatives.',['Threshold','Alert volume','Cost of error']]
    },next:'Calibrate alert volume against investigation capacity and the financial cost of missed fraud.',flow:[['01','FRAME','Define the cost of missed fraud and false alarms.'],['02','BALANCE','Handle extreme class imbalance explicitly.'],['03','MODEL','Compare supervised and anomaly detection approaches.'],['04','DECIDE','Optimize the operating point around precision and recall.']],repo:'https://github.com/NurMithu/fraud-detection'}},
    sentiment:{no:'04',title:'Customer Sentiment Analysis',summary:'Turn unstructured customer language into measurable sentiment and recurring complaint themes that teams can act on.',stack:'PYTHON · TF-IDF · NLP',focus:'CUSTOMER VOICE',visual:['SENTIMENT','0.714','MACRO F1'],metrics:[['MODEL PERFORMANCE','Macro F1 0.714'],['BASELINE','0.513'],['SIGNAL','Root-cause themes']],stories:{
      problem:['BUSINESS PROBLEM','What are customers telling us repeatedly, and where is the friction?',['Customer voice','Themes','Priorities']],
      method:['ANALYTICAL METHOD','Transform language into measurable features, compare classification approaches and group recurring themes.',['TF-IDF','Classification','Themes']],
      evidence:['MODEL EVIDENCE','Macro F1 0.714 is the reported result against a 0.513 baseline. The useful output is the structure behind the score.',['Macro F1','Baseline','Themes']],
      decision:['DECISION LAYER','Connect recurring themes to product, service or campaign owners and track how those themes change.',['Root causes','Ownership','Trend']]
    },next:'Connect themes to product, service or campaign owners and track changes over time.',flow:[['01','FRAME','Define what customer language needs to reveal.'],['02','TEXT','Transform language into machine-readable signals.'],['03','CLASSIFY','Compare a simple baseline with trained classifiers.'],['04','EXPLAIN','Group complaints into themes a business can act on.']],repo:'https://github.com/NurMithu/sentiment-analysis'}}
  };
  let current=null,anim=0;
  function resize(){if(!canvas)return;const d=Math.min(devicePixelRatio||1,2);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;ctx.setTransform(d,0,0,d,0,0)}
  function draw(){
    if(!ctx||!current||!modal.classList.contains('open'))return;
    anim+=.012;const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);
    const cx=w*.5,cy=h*.5,r=Math.min(w,h)*.24;
    for(let ring=0;ring<3;ring++){ctx.beginPath();ctx.arc(cx,cy,r+ring*28+Math.sin(anim*2+ring)*5,0,Math.PI*2);ctx.strokeStyle=ring===0?'rgba(183,255,60,.24)':'rgba(124,92,255,.13)';ctx.stroke()}
    for(let i=0;i<36;i++){const a=i/36*Math.PI*2+anim*(i%2?.35:-.22),rr=r+18*Math.sin(i*1.7+anim);const x=cx+Math.cos(a)*rr,y=cy+Math.sin(a)*rr;ctx.beginPath();ctx.arc(x,y,1.5+(i%4===0?2:0),0,Math.PI*2);ctx.fillStyle=i%4===0?'rgba(183,255,60,.7)':'rgba(124,92,255,.35)';ctx.fill()}
    requestAnimationFrame(draw);
  }
  function setStory(key){
    const s=current.stories[key];if(!s)return;
    document.querySelectorAll('.case-story-tab').forEach(t=>t.classList.toggle('active',t.dataset.story===key));
    storyKicker.textContent=s[0];storyTitle.textContent=s[1];storyCopy.textContent=s[1].includes('?')?s[1]:s[1];
    storyCopy.textContent=key==='problem'?s[1]:({method:'The modeling path is designed to make the result testable, traceable and useful.',evidence:'The reported metric is shown with the validation logic that makes it meaningful.',decision:'The final layer translates model output into a practical decision or workflow.'}[key]);
    storyPoints.innerHTML=s[2].map(x=>'<span>'+x+'</span>').join('');
  }
  function openCase(id){
    current=cases[id];if(!current)return;
    no.textContent=current.no;title.textContent=current.title;summary.textContent=current.summary;stack.textContent=current.stack;focus.textContent=current.focus;
    label.textContent=current.visual[0];value.textContent=current.visual[1];sub.textContent=current.visual[2];
    metrics.innerHTML=current.metrics.map(x=>'<div class="case-metric"><span>'+x[0]+'</span><strong>'+x[1]+'</strong></div>').join('');
    flow.innerHTML=current.flow.map(x=>'<div class="flow-row"><span>'+x[0]+'</span><div><strong>'+x[1]+'</strong><p>'+x[2]+'</p></div></div>').join('');
    next.textContent=current.next;repo.href=current.repo;setStory('problem');
    modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';resize();draw();
  }
  function closeCase(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';current=null}
  document.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>openCase(b.dataset.case)));
  document.querySelectorAll('[data-close-case]').forEach(b=>b.addEventListener('click',closeCase));
  document.querySelectorAll('.case-story-tab').forEach(t=>t.addEventListener('click',()=>setStory(t.dataset.story)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCase()});
  addEventListener('resize',resize,{passive:true});
})();
/* V7 — client command center */
(() => {
  const modes = {
    analysis: {i:'01',title:'Find the signal before building the model.',copy:'EDA, statistical analysis, segmentation, experiment design and decision-ready reporting.',tags:['EDA','Statistics','Business insight'],best:'Unclear business questions'},
    ml: {i:'02',title:'Prove the prediction is useful.',copy:'Baseline-first predictive modeling for churn, forecasting, classification, risk and decision thresholds.',tags:['Baseline','ML','Evaluation'],best:'A decision needs a prediction'},
    ongoing: {i:'03',title:'Turn analytics into a repeatable system.',copy:'Recurring customer analytics, KPI monitoring, experimentation and reusable Python/SQL workflows.',tags:['Python','SQL','Reporting'],best:'Teams that need an ongoing data partner'}
  };
  const tabs=document.querySelectorAll('.command-tab');
  const setMode=(key)=>{
    const m=modes[key]; if(!m)return;
    tabs.forEach(t=>t.classList.toggle('active',t.dataset.mode===key));
    const set=(id,val)=>{const el=document.getElementById(id);if(el)el.textContent=val};
    set('command-index',m.i);set('command-title',m.title);set('command-copy',m.copy);set('command-best',m.best);
    const tags=document.getElementById('command-tags');if(tags)tags.innerHTML=m.tags.map(x=>'<span>'+x+'</span>').join('');
  };
  tabs.forEach(t=>t.addEventListener('click',()=>setMode(t.dataset.mode)));

  const copy=document.getElementById('copy-brief');
  if(copy){
    copy.addEventListener('click',async()=>{
      const name=document.getElementById('brief-name')?.value.trim()||'Not provided';
      const type=document.getElementById('brief-type')?.value||'Not provided';
      const problem=document.getElementById('brief-problem')?.value.trim()||'Not provided';
      const brief='PROJECT BRIEF\n\nName: '+name+'\nProject: '+type+'\nProblem: '+problem+'\n\nSent from Nur-A-Alam portfolio.';
      try{
        await navigator.clipboard.writeText(brief);
        const s=document.getElementById('brief-status');if(s)s.textContent='Copied. Paste it into your email or message.';
        copy.innerHTML='Copied ✓';
        setTimeout(()=>copy.innerHTML='Copy project brief ↗',1800);
      }catch(e){
        const s=document.getElementById('brief-status');if(s)s.textContent='Copy blocked by browser. Select the fields and copy manually.';
      }
    });
  }
})();


/* V8 — outcome map interaction */
(() => {
  const options=document.querySelectorAll('.outcome-option');
  const data={
    retention:{
      kicker:'CUSTOMER SIGNAL',step:'01 / 04',
      title:'Find who is at risk and why.',
      copy:'Start with customer behavior, retention drivers and value. Build a defensible churn signal before deciding who should receive an intervention.',
      deliver:'Customer health + churn analysis'
    },
    forecast:{
      kicker:'PLANNING SIGNAL',step:'02 / 04',
      title:'Turn uncertainty into a planning range.',
      copy:'Build a time-aware forecast, identify the drivers that move demand and make the uncertainty visible enough for a team to plan around.',
      deliver:'Forecast + driver analysis + scenario view'
    },
    analytics:{
      kicker:'EVIDENCE SIGNAL',step:'03 / 04',
      title:'Turn scattered data into one clear answer.',
      copy:'Start with the question, audit the data, test the evidence and finish with a recommendation that explains what the team should do next.',
      deliver:'Decision-ready analysis + statistical evidence'
    }
  };
  const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value};
  options.forEach(option=>option.addEventListener('click',()=>{
    const d=data[option.dataset.outcome];if(!d)return;
    options.forEach(o=>o.classList.toggle('active',o===option));
    set('outcome-kicker',d.kicker);set('outcome-step',d.step);set('outcome-title',d.title);
    set('outcome-copy',d.copy);set('outcome-deliver',d.deliver);
  }));
})();


/* V12 — business atmosphere controller */
(() => {
  const atmosphere = document.querySelector('.world-atmosphere-label');
  const sections = [
    {selector:'.world-growth', world:'growth', label:'CUSTOMER GROWTH'},
    {selector:'.world-executive', world:'executive', label:'EXECUTIVE PERFORMANCE'},
    {selector:'.world-operations', world:'operations', label:'OPERATIONS / PLANNING'},
    {selector:'.world-risk', world:'risk', label:'RISK / CONTROLS'},
    {selector:'.world-research', world:'research', label:'RESEARCH / EVIDENCE'},
    {selector:'.world-marketing', world:'marketing', label:'MARKETING / ACQUISITION'}
  ].map(item => ({...item, el:document.querySelector(item.selector)})).filter(item => item.el);

  if (!sections.length) return;

  const setWorld = item => {
    document.body.dataset.world = item.world;
    if (atmosphere) atmosphere.textContent = item.label;
  };

  const observer = new IntersectionObserver(entries => {
    const visible = entries
      .filter(entry => entry.isIntersecting)
      .sort((a,b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (visible) {
      const item = sections.find(x => x.el === visible.target);
      if (item) setWorld(item);
    }
  }, {
    threshold:[0.18,0.35,0.55],
    rootMargin:'-18% 0px -32% 0px'
  });

  sections.forEach(item => observer.observe(item.el));

  // Give the first business world an immediate visual identity.
  setWorld(sections[0]);
})();
