(function(){
var d=document,h=d.documentElement,fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
h.classList.add('js');
d.querySelectorAll('.split').forEach(function(el){var i=0;el.innerHTML=el.textContent.split('\n').map(function(l){l=l.trim();return l?'<span class="ln">'+l.split('').map(function(c){return '<span class="ch" style="--i:'+(i++)+'">'+(c===' '?'&nbsp;':c)+'</span>'}).join('')+'</span>':''}).join('')});
d.querySelectorAll('.scrub').forEach(function(el){el.innerHTML=el.textContent.trim().split(' ').map(function(w){return '<span>'+w+'</span>'}).join(' ')});
function go(){d.body.classList.add('ready')}
var pre=d.getElementById('pre');
if(pre&&!sessionStorage.getItem('seen')){var n=0,c=d.getElementById('cnt'),t=setInterval(function(){n+=Math.ceil(Math.random()*9);if(n>=100){n=100;clearInterval(t);setTimeout(function(){pre.classList.add('done');go();sessionStorage.setItem('seen',1)},250)}c.textContent=n},60)}
else{if(pre)pre.remove();setTimeout(go,50)}
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.15});
d.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
var bar=d.getElementById('bar'),hero=d.querySelector('.hero'),sc=d.querySelectorAll('.scrub'),arch=d.querySelector('.arch');
function onS(){var m=h.scrollHeight-innerHeight;bar.style.transform='scaleX('+(m>0?scrollY/m:0)+')';
if(arch&&scrollY<innerHeight)arch.style.setProperty('--py',scrollY*.18+'px');
sc.forEach(function(el){var r=el.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.85-r.top)/(r.height+innerHeight*.35))),w=el.children,k=Math.round(p*w.length);for(var i=0;i<w.length;i++)w[i].classList.toggle('on',i<k)})}
addEventListener('scroll',onS,{passive:true});onS();
if(fine){h.classList.add('hc');var cur=d.createElement('div');cur.className='cur';d.body.appendChild(cur);var x=0,y=0,cx=0,cy=0;
addEventListener('mousemove',function(e){x=e.clientX;y=e.clientY;if(hero){hero.style.setProperty('--mx',e.clientX+'px');hero.style.setProperty('--my',(e.clientY+scrollY)+'px')}});
(function l(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;cur.style.transform='translate('+cx+'px,'+cy+'px)';requestAnimationFrame(l)})();
d.querySelectorAll('a,button,[data-zoom]').forEach(function(a){a.addEventListener('mouseenter',function(){cur.classList.add('big')});a.addEventListener('mouseleave',function(){cur.classList.remove('big')})});
d.querySelectorAll('[data-tilt]').forEach(function(el){el.addEventListener('mousemove',function(e){var r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;el.style.transform='rotateY('+px*10+'deg) rotateX('+-py*10+'deg) translateY(-6px)'});el.addEventListener('mouseleave',function(){el.style.transform=''})})}
var lb=d.getElementById('lb');
if(lb){d.querySelectorAll('[data-zoom]').forEach(function(f){f.addEventListener('click',function(){lb.firstElementChild.src=f.querySelector('img').src;lb.classList.add('on')})});lb.addEventListener('click',function(){lb.classList.remove('on')});addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')})}
})();
