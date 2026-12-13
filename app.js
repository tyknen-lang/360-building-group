/* 360 Building Group — shared site script */
(function(){
  var d=document;
  // FAQ: one answer open at a time within each list
  [].forEach.call(d.querySelectorAll('.faq'),function(list){
    var items=[].slice.call(list.querySelectorAll('.faq-item'));
    items.forEach(function(x){x.addEventListener('toggle',function(){if(x.open)items.forEach(function(o){if(o!==x&&o.open)o.open=false;});});});
  });

  // Project request form (contact page)
  var form=d.getElementById('form');
  if(form){
    var err=d.getElementById('err'),card=d.getElementById('card');
    form.noValidate=true;
    try{var want=new URLSearchParams(location.search).get('project');
      if(want)[].forEach.call(form.querySelectorAll('input[name="ptype"]'),function(r){if(r.value===want)r.checked=true;});}catch(_){}
    var fail=function(m,el){err.textContent=m;err.classList.add('show');el.focus();};
    form.addEventListener('input',function(){err.classList.remove('show');});
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var v=function(n){return (form.elements[n].value||'').trim();};
      var ck=form.querySelector('input[name="ptype"]:checked'),type=ck?ck.value:'Project';
      if(!v('first'))return fail('Please enter your first name.',form.elements.first);
      if(v('phone').replace(/\D/g,'').length<10)return fail('Please enter a valid 10-digit phone number.',form.elements.phone);
      if(v('email')&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')))return fail('Please check your email address.',form.elements.email);
      var body='Name: '+v('first')+' '+v('last')+'\nPhone: '+v('phone')+'\nEmail: '+(v('email')||'-')+'\nProject type: '+type+'\nCity: '+(v('city')||'-')+'\nTimeline: '+v('timeline')+'\n\n'+v('message');
      window.location.href='mailto:360buildinggroupfl@gmail.com?subject='+encodeURIComponent('Project Request: '+type+' — '+v('first')+' '+v('last'))+'&body='+encodeURIComponent(body);
      d.getElementById('tTitle').textContent='Thank You, '+v('first')+'!';
      d.getElementById('tText').textContent='Your '+type.toLowerCase()+' request is ready to send in your email app. We’ll be in touch soon to schedule a consultation.';
      card.classList.add('sent');
    });
    d.getElementById('again').addEventListener('click',function(){form.reset();card.classList.remove('sent');});
  }

  // Project photo viewer (projects page)
  function openBox(){var t=location.hash&&d.getElementById(location.hash.slice(1));return t?t.closest('.lbx'):null;}
  function syncBox(){d.documentElement.style.overflow=openBox()?'hidden':'';}
  window.addEventListener('hashchange',syncBox);syncBox();
  d.addEventListener('keydown',function(e){
    if(e.key==='Escape'&&location.hash==='#menu'){location.hash='!';return;}
    var bx=openBox();if(!bx)return;
    if(e.key==='Escape'){e.preventDefault();location.hash='projects';}
    else if(e.key==='ArrowRight'||e.key==='ArrowLeft'){var tr=bx.querySelector('.lbx-track');tr.scrollBy({left:(e.key==='ArrowRight'?1:-1)*tr.clientWidth,behavior:'smooth'});}
  });

  // Before / after sliders
  var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  [].forEach.call(d.querySelectorAll('.ba'),function(ba){
    var rg=ba.querySelector('.ba-range'),bb=ba.querySelector('.ba-before'),bh=ba.querySelector('.ba-handle'),raf=null;
    function set(v){v=Math.max(0,Math.min(100,v));bb.style.clipPath='inset(0 '+(100-v)+'% 0 0)';bh.style.left=v+'%';rg.value=Math.round(v);}
    function stop(){if(raf){cancelAnimationFrame(raf);raf=null;}}
    function pos(x){var r=ba.getBoundingClientRect();return (x-r.left)/r.width*100;}
    ba.sweep=function(){if(reduce)return;stop();var t0=null;(function st(ts){if(!t0)t0=ts;var q=(ts-t0)/1600;if(q>=1){set(50);raf=null;return;}set(50+32*Math.sin(q*Math.PI*2));raf=requestAnimationFrame(st);})(performance.now());};
    set(50);
    rg.addEventListener('input',function(){stop();set(+rg.value);});
    var down=false,live=false,sx=0,sy=0,pid=null;
    ba.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&e.button!==0)return;
      stop();down=true;sx=e.clientX;sy=e.clientY;pid=e.pointerId;live=e.pointerType==='mouse';
      if(live){try{ba.setPointerCapture(pid);}catch(_){}ba.classList.add('drag');set(pos(e.clientX));e.preventDefault();}
    });
    ba.addEventListener('pointermove',function(e){
      if(!down)return;
      if(!live){var dx=Math.abs(e.clientX-sx),dy=Math.abs(e.clientY-sy);if(dx<3&&dy<3)return;if(dy>dx*1.2){down=false;return;}live=true;try{ba.setPointerCapture(pid);}catch(_){}ba.classList.add('drag');}
      set(pos(e.clientX));
    });
    function end(e){if(down&&!live&&e.type==='pointerup')set(pos(e.clientX));down=false;live=false;ba.classList.remove('drag');}
    ba.addEventListener('pointerup',end);ba.addEventListener('pointercancel',end);
    ba.addEventListener('dragstart',function(e){e.preventDefault();});
  });
  [].forEach.call(d.querySelectorAll('.ba-radio'),function(r){r.addEventListener('change',function(){
    var b=d.querySelector('.ba-set[data-s="'+r.id.slice(3)+'"] .ba');if(b&&b.sweep)setTimeout(b.sweep,200);});});
  var first=d.querySelector('.ba-set[data-s="0"] .ba');
  if(first&&'IntersectionObserver' in window){var bo=new IntersectionObserver(function(es){if(es[0].isIntersecting){bo.disconnect();first.sweep();}},{threshold:.6});bo.observe(first);}

  // Scroll-in animations
  ['.svc-grid','.pgrid','.trust','.faq','.cpoints','.steps','.photo-row','.rel'].forEach(function(sel){
    [].forEach.call(d.querySelectorAll(sel),function(g){
      var n=0;[].forEach.call(g.children,function(c){if(c.classList.contains('steps-line'))return;c.classList.add('reveal');c.style.setProperty('--d',((n++%5)*0.1)+'s');});
    });
  });
  var tt=d.getElementById('toTop'),hdr=d.getElementById('hdr'),fc=d.getElementById('fcall'),hero=d.getElementById('top'),steps=d.getElementById('steps'),ready=false;
  function onScroll(){
    var y=window.scrollY;
    if(hdr)hdr.classList.toggle('shrink',y>40);
    if(fc)fc.classList.toggle('show',hero?y>hero.offsetHeight-120:y>300);
    if(tt)tt.classList.toggle('show',y>900);
    if(ready){var vh=window.innerHeight;[].forEach.call(d.querySelectorAll('.reveal:not(.in)'),function(e){if(e.offsetParent!==null&&e.getBoundingClientRect().top<vh)e.classList.add('in');});
      if(steps&&steps.getBoundingClientRect().top<vh*0.8)steps.classList.add('in');}
  }
  window.addEventListener('scroll',onScroll,{passive:true});
  var els=d.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
    [].forEach.call(els,function(el){io.observe(el);});
    if(steps)new IntersectionObserver(function(es,o){if(es[0].isIntersecting){steps.classList.add('in');o.disconnect();}},{threshold:.3}).observe(steps);
  }else{[].forEach.call(els,function(el){el.classList.add('in');});if(steps)steps.classList.add('in');}
  ready=true;onScroll();
  var yr=d.getElementById('yr');if(yr)yr.textContent=new Date().getFullYear();
})();
