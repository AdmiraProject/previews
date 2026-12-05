/* Grupo Vanzini — v1 interactions */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var desk=function(){return window.innerWidth>991};

/* header: hide on scroll down, show on scroll up (500ms ease); dark glass on home once scrolled */
var hd=$('.hd'),lastY=window.scrollY,ticking=false;
function onScroll(){var y=window.scrollY;
  if(hd){ if(y>lastY&&y>120&&!document.body.classList.contains('menu-open'))hd.classList.add('up'); else if(y<lastY)hd.classList.remove('up');
    hd.classList.toggle('scrolled',y>10);}
  lastY=y;ticking=false;}
window.addEventListener('scroll',function(){if(!ticking){requestAnimationFrame(onScroll);ticking=true}},{passive:true});onScroll();

/* desktop dropdown */
$$('.nav>li.has').forEach(function(li){var b=$('button',li),t;
  li.addEventListener('mouseenter',function(){clearTimeout(t);li.classList.add('open');b.setAttribute('aria-expanded','true')});
  li.addEventListener('mouseleave',function(){t=setTimeout(function(){li.classList.remove('open');b.setAttribute('aria-expanded','false')},120)});
  b.addEventListener('click',function(){var o=li.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false')});
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){$$('.nav>li.open').forEach(function(l){l.classList.remove('open')});document.body.classList.remove('menu-open')}});

/* mobile menu */
var bg=$('.burger');if(bg)bg.addEventListener('click',function(){var o=document.body.classList.toggle('menu-open');bg.setAttribute('aria-expanded',o?'true':'false');if(o&&hd)hd.classList.remove('up')});
$$('.mm a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('menu-open')})});

/* hover-play videos (feature cards) */
$$('[data-hoverplay]').forEach(function(c){var v=$('video',c);if(!v)return;
  c.addEventListener('mouseenter',function(){if(desk()){var p=v.play();if(p&&p.catch)p.catch(function(){})}});
  c.addEventListener('mouseleave',function(){if(desk())v.pause()});});

/* feature card: heading lifts by paragraph height + 8px */
function liftCards(){$$('.fcard').forEach(function(c){var h=$('.h3',c),bp=$('.bp',c);if(!h||!bp)return;
  if(desk()){c.onmouseenter=function(){h.style.transform='translateY(-'+(bp.scrollHeight+8)+'px)'};c.onmouseleave=function(){h.style.transform=''}}
  else{c.onmouseenter=c.onmouseleave=null;h.style.transform=''}})}
liftCards();window.addEventListener('resize',liftCards);

/* mobile feature slider dots */
var fg=$('.fgrid'),dots=$$('.mdots .d i');
if(fg&&dots.length){fg.addEventListener('scroll',function(){var i=Math.round(fg.scrollLeft/336);dots.forEach(function(d,k){d.classList.toggle('on',k===i)})},{passive:true});
  var nx=$('.mdots .nx');if(nx)nx.addEventListener('click',function(e){e.preventDefault();var max=fg.scrollWidth-fg.clientWidth;fg.scrollTo({left:fg.scrollLeft>=max-4?0:fg.scrollLeft+336,behavior:'smooth'})});}

/* home hero slider: 5s autoplay, countdown, 0.5s crossfade, pause on nav hover, click stops */
var hero=$('.hero');
if(hero){var slides=$$('.slide',hero),btns=$$('.pillnav button',hero),tm=$('.timer',hero),cur=0,left=5,auto=desk(),iv,paused=false,stopped=false;
  function show(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,k){var on=k===cur;s.classList.toggle('on',on);s.setAttribute('aria-hidden',on?'false':'true');
      var v=$('video',s);if(v){if(on){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()}});
    btns.forEach(function(b,k){b.classList.toggle('on',k===cur);b.setAttribute('aria-selected',k===cur?'true':'false')});left=5;if(tm)tm.textContent=left;}
  function tick(){if(paused||stopped||!auto)return;left--;if(left<=0){show(cur+1)}else if(tm)tm.textContent=left}
  btns.forEach(function(b,k){b.addEventListener('click',function(){stopped=true;show(k);if(tm)tm.style.visibility='hidden'})});
  var nav=$('.snav',hero);if(nav){nav.addEventListener('mouseenter',function(){paused=true});nav.addEventListener('mouseleave',function(){paused=false})}
  var st;window.addEventListener('scroll',function(){paused=true;clearTimeout(st);st=setTimeout(function(){paused=false},200)},{passive:true});
  window.addEventListener('resize',function(){auto=desk()});
  show(0);iv=setInterval(tick,1000);}

/* planta accordion: highlight box slides (top .5s ease) */
$$('.acc').forEach(function(acc){var hl=$('.hl',acc),bs=$$('button',acc),vids=$$('[data-acc-video]');
  function set(i){bs.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-expanded',k===i?'true':'false')});
    requestAnimationFrame(function(){setTimeout(function(){var b=bs[i];if(hl){hl.style.top=(b.offsetTop-8)+'px';hl.style.height=(b.offsetHeight+4)+'px'}},0)});}
  bs.forEach(function(b,k){b.addEventListener('click',function(){set(k)})});
  set(0);window.addEventListener('resize',function(){var i=bs.findIndex(function(b){return b.classList.contains('on')});set(i<0?0:i)});
  /* recompute after the opening text finishes expanding */
  bs.forEach(function(b){$('.d',b).addEventListener('transitionend',function(){var i=bs.findIndex(function(x){return x.classList.contains('on')});var t=bs[i];if(hl){hl.style.top=(t.offsetTop-8)+'px';hl.style.height=(t.offsetHeight+4)+'px'}})});
});
$$('.pv video').forEach(function(v){function on(){v.classList.add('on')}if(v.readyState>=2)on();else{v.addEventListener('loadeddata',on);setTimeout(on,1200)}});

/* generic tab groups: [data-tabs] > [data-tab] buttons, [data-pane] panes */
$$('[data-tabs]').forEach(function(g){var bs=$$('[data-tab]',g),ps=$$('[data-pane]',g),bar=$('.bar',g);
  function set(i){bs.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i?'true':'false')});
    ps.forEach(function(p,k){p.classList.toggle('on',k===i);var v=$('video',p);if(v){if(k===i){var pr=v.play();if(pr&&pr.catch)pr.catch(function(){})}else v.pause()}});
    if(bar&&bs[i]){bar.style.left=bs[i].offsetLeft+'px';bar.style.width=bs[i].offsetWidth+'px'}
    var conn=$('.conn .v',g);if(conn&&bs[i]){conn.style.left=(bs[i].offsetLeft+bs[i].offsetWidth/2)+'px'}}
  bs.forEach(function(b,k){b.addEventListener('click',function(){set(k)})});set(0);
  window.addEventListener('resize',function(){var i=bs.findIndex(function(b){return b.classList.contains('on')});set(i<0?0:i)});});

/* height accordions (FAQ / services / recognition): content height 0 -> auto */
$$('[data-acc]').forEach(function(list){var single=list.hasAttribute('data-single');var its=$$('[data-it]',list);
  its.forEach(function(it){var b=$('button',it),a=$('.a',it);
    b.addEventListener('click',function(){var open=!it.classList.contains('on');
      if(single)its.forEach(function(o){if(o!==it&&o.classList.contains('on')){o.classList.remove('on');$('.a',o).style.height='0px';$('button',o).setAttribute('aria-expanded','false');var mk=$('button b',o);if(mk)mk.textContent='+'}});
      it.classList.toggle('on',open);a.style.height=open?a.scrollHeight+'px':'0px';b.setAttribute('aria-expanded',open?'true':'false');
      var m=$('b',b);if(m)m.textContent=open?'−':'+';
      var img=it.getAttribute('data-img'),tgt=$('[data-acc-img]');if(open&&img&&tgt){tgt.style.opacity=0;setTimeout(function(){tgt.src=img;tgt.style.opacity=1},200)}});
    if(it.classList.contains('on')){a.style.height='auto'}});});

/* timeline (nosotros): click to activate on desktop */
$$('.tl').forEach(function(tl){var cs=$$('.tlc',tl);cs.forEach(function(c){c.addEventListener('click',function(){if(!desk())return;cs.forEach(function(o){o.classList.toggle('on',o===c);o.setAttribute('aria-expanded',o===c?'true':'false')})})})});

/* clientes filter */
$$('.flt').forEach(function(f){var bs=$$('button',f),cards=$$('.ccard');bs.forEach(function(b){b.addEventListener('click',function(){var k=b.getAttribute('data-f');
  bs.forEach(function(x){x.classList.toggle('on',x===b)});cards.forEach(function(c){c.classList.toggle('hide',!(k==='all'||(' '+c.getAttribute('data-c')+' ').indexOf(' '+k+' ')>-1))})})})});

/* lead forms hand off to the shared activation popup */
$$('form[data-handoff]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var err=$('.ferr',f);
  var name=((f.elements.name&&f.elements.name.value)||'').trim(),last=f.elements.last?f.elements.last.value.trim():'';if(last)name=(name+' '+last).trim();
  var email=(f.elements.email.value||'').trim(),phone=(f.elements.phone.value||'').trim();
  var svc=(f.elements.service&&f.elements.service.value)||f.getAttribute('data-handoff');
  if(!name||!/^\S+@\S+\.\S+$/.test(email)||phone.replace(/\D/g,'').length<10){if(err)err.textContent='Escribe tu nombre, un correo válido y un teléfono de 10 dígitos.';return}
  if(err)err.textContent='';
  if(window.VanziniActivate)window.VanziniActivate.open(svc,{name:name,email:email,phone:phone});});});

/* scroll reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});$$('.rv').forEach(function(el){io.observe(el)})}else $$('.rv').forEach(function(el){el.classList.add('in')});

/* lazy-play background loops only when visible */
if('IntersectionObserver' in window){var vo=new IntersectionObserver(function(es){es.forEach(function(e){var v=e.target;if(v.closest('.slide')&&!v.closest('.slide.on'))return;if(v.closest('[data-hoverplay]')&&desk())return;if(v.closest('[data-pane]:not(.on)'))return;
  if(e.isIntersecting){var p=v.play();if(p&&p.catch)p.catch(function(){})}else v.pause()})},{threshold:.05});$$('video[data-bg]').forEach(function(v){vo.observe(v)})}
})();
