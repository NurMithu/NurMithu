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