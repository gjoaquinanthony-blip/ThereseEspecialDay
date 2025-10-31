
(function(){
  // Preloader fade
  const pre = document.getElementById('preloader');
  setTimeout(()=>{ if(pre){ pre.style.transition='opacity 0.8s'; pre.style.opacity='0'; setTimeout(()=>pre.remove(),900); } }, 1200);

  // Countdown
  const target = new Date('2025-11-08T13:00:00');
  function update(){
    const now = new Date();
    let diff = Math.max(0, target - now);
    const days = Math.floor(diff / (1000*60*60*24));
    diff -= days*(1000*60*60*24);
    const hours = Math.floor(diff / (1000*60*60));
    diff -= hours*(1000*60*60);
    const minutes = Math.floor(diff / (1000*60));
    diff -= minutes*(1000*60);
    const seconds = Math.floor(diff/1000);
    const ids = ['days','hours','minutes','seconds'];
    [days,hours,minutes,seconds].forEach((v,i)=>{ const el = document.getElementById(ids[i]); if(el) el.textContent = String(v).padStart(2,'0'); });
  }
  update(); setInterval(update,1000);

  // Gallery gentle auto-scroll + parallax
  const gallery = document.getElementById('galleryWrap');
  if(gallery){
    const slides = gallery.querySelectorAll('.slide');
    let idx = 0;
    function show(i){
      slides.forEach((s,si)=>{ s.style.transform = si===i? 'scale(1.02) translateY(-6px)' : 'scale(0.985)'; s.style.opacity = si===i? '1' : '0.5'; });
    }
    if(slides.length>0){
      show(0);
      setInterval(()=>{ idx = (idx+1)%slides.length; show(idx); },3800);
    }
  }

  // Sparkles canvas (subtle)
  const canvas = document.getElementById('sparkles');
  if(canvas){
    const ctx = canvas.getContext('2d');
    function resize(){ canvas.width = canvas.clientWidth; canvas.height = canvas.clientHeight; }
    window.addEventListener('resize', resize);
    resize();
    const sparks = [];
    for(let i=0;i<40;i++){
      sparks.push({x:Math.random()*canvas.width,y:Math.random()*canvas.height, r: Math.random()*1.6+0.2, vx:(Math.random()-0.5)*0.2, vy:(Math.random()-0.5)*0.2, a:Math.random()*0.9+0.1});
    }
    function draw(){
      ctx.clearRect(0,0,canvas.width,canvas.height);
      sparks.forEach(s=>{
        s.x += s.vx; s.y += s.vy;
        if(s.x<0) s.x=canvas.width;
        if(s.x>canvas.width) s.x=0;
        if(s.y<0) s.y=canvas.height;
        if(s.y>canvas.height) s.y=0;
        ctx.beginPath();
        ctx.globalAlpha = s.a;
        ctx.fillStyle = 'rgba(255,245,250,0.9)';
        ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fill();
      });
      requestAnimationFrame(draw);
    }
    draw();
  }

  // Inject butterflies (decorative)
  function makeButterflies(count,containerSelector){
    const container = document.querySelector(containerSelector);
    if(!container) return;
    for(let i=0;i<count;i++){
      const b = document.createElement('div');
      b.className = 'butterfly';
      b.style.left = Math.random()*90+'%';
      b.style.top = (20 + Math.random()*60)+'%';
      b.style.width = (20+Math.random()*36)+'px';
      b.style.height = b.style.width;
      b.style.opacity = 0.8 - Math.random()*0.5;
      b.style.transform = 'translate(-50%,-50%) rotate('+(Math.random()*40-20)+'deg)';
      b.style.background = 'radial-gradient(circle at 35% 30%, #ffdfe9, #ffd1e3)';
      container.appendChild(b);
    }
  }
  makeButterflies(6,'.hero-layer');
  makeButterflies(6,'.butterfly-bottom');

  // play/pause music control
  const music = document.getElementById('bg-music');
  const playBtn = document.getElementById('playBtn');
  playBtn.addEventListener('click', async ()=>{
    try{
      if(music.paused){ await music.play(); playBtn.textContent = 'Pause Music'; }
      else { music.pause(); playBtn.textContent = 'Play Music Box'; }
    }catch(e){
      playBtn.textContent = 'Tap to Play';
    }
  });

  // fade music when reaching thanks section
  const thanks = document.getElementById('thanks');
  if(thanks){
    window.addEventListener('scroll', ()=>{
      const rect = thanks.getBoundingClientRect();
      if(rect.top < window.innerHeight && rect.top > -rect.height){
        music.volume = 0.4;
      } else { music.volume = 1.0; }
    });
  }

})();
