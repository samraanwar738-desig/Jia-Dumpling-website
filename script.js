(function(){
var cl=function(x){return x<0?0:x>1?1:x},sg=function(p,a,b){var t=cl((p-a)/(b-a));return t*t*(3-2*t)};
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
if(window.IMG)$$('img[data-i]').forEach(function(i){i.src=IMG[i.dataset.i]});
function vis(e){return e&&e.offsetHeight>0}
function pr(s){var r=s.getBoundingClientRect();return cl(-r.top/(r.height-innerHeight))}
function S(e,o,x,y,sc,r){e.style.opacity=o;e.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+sc.toFixed(3)+') rotate('+r.toFixed(2)+'deg)'}
var st=$('.stage.hero'),mn=$('.stage.menu'),sl=$('.story .slot'),A={},tk=false;
if(st)['ht','hf','hi','ni','nt','nl','nr','li','lt','lc'].forEach(function(k){A[k]=$('.'+k,st)});
function f(){tk=false;var vh=innerHeight,vw=innerWidth;
if(vis(st)){var p=pr(st),a=sg(p,0,.14),b=sg(p,.08,.30),c=sg(p,.16,.30);
S(A.ht,1-a,0,-a*40,1,0);S(A.hf,1-sg(p,0,.12),0,0,1,0);S(A.hi,1-c,b*vw*.1,-b*vh*.18,1-b*.25,-b*6);
var ni=sg(p,.22,.42),nd=sg(p,.58,.78),no=sg(p,.66,.80);
S(A.ni,ni*(1-no),0,-(1-ni)*vh*.1+nd*vh*.28,(.86+.14*ni)*(1-nd*.18),0);
var tr=sg(p,.34,.50),tl=tr*(1-sg(p,.58,.68));
S(A.nt,tl,0,(1-tr)*20,1,0);S(A.nl,tl,-(1-tr)*40,0,1,0);S(A.nr,tl,(1-tr)*40,0,1,0);
var li=sg(p,.62,.82),lt=sg(p,.76,.90),lc=sg(p,.82,.94);
S(A.li,li,0,-(1-li)*vh*.08,.9+.1*li,0);S(A.lt,lt,0,(1-lt)*20,1,0);S(A.lc,lc,0,(1-lc)*20,1,0)}
if(vis(mn)){var m=pr(mn),lv=sg(m,.45,.75);
$$('.dish',mn).forEach(function(d,i){var r=sg(m,.08*i,.35+.08*i),cp=sg(m,.55+.06*i,.75+.06*i),cap=$('figcaption',d);
S($('img',d),1,0,(1-r)*vh*.3-lv*vh*.04,1+lv*.06,lv*(i-1)*3);cap.style.opacity=cp;cap.style.transform='translateY('+((1-cp)*16).toFixed(1)+'px)'});
$('.mh',mn).style.transform='translateY('+(-lv*vh*.05).toFixed(1)+'px)'}
if(vis(sl)){var bb=sl.getBoundingClientRect();$('img',sl).style.transform='scale('+(1.05+cl(.5-((bb.top+bb.height/2-vh/2)/vh)*.5)*.12).toFixed(3)+')'}}
function q(){if(!tk){tk=true;requestAnimationFrame(f)}}
addEventListener('scroll',q,{passive:true});addEventListener('resize',q);
if(sl){var toss=function(){sl.classList.remove('go');void sl.offsetWidth;sl.classList.add('go');setTimeout(function(){sl.classList.remove('go')},2400)};
$('.tag',sl).addEventListener('click',toss);
if('IntersectionObserver' in window){var once=new IntersectionObserver(function(e){if(e[0].isIntersecting){toss();once.disconnect()}},{threshold:.6});once.observe(sl)}}
var fm=$('#bookform');if(fm){var d=$('#bdate');if(d)d.min=new Date().toISOString().slice(0,10);
fm.addEventListener('submit',function(e){e.preventDefault();var g=function(n){return fm.elements[n].value};
$('#bookok span').textContent='Thank you, '+g('gname')+'. We have noted a table for '+g('guests')+' on '+g('bdate')+' at '+g('btime')+'. We will confirm shortly.';
fm.hidden=true;$('#bookok').hidden=false;scrollTo({top:0,behavior:'instant'})})}
var V=['home','menu','story','book'],T={home:'Jia Dumpling House',menu:'Menu · Jia Dumpling House',story:'Our Story · Jia Dumpling House',book:'Book a Table · Jia Dumpling House'};
if($('.view[id^=v-]')){function route(){var n=(location.hash||'#home').slice(1);if(V.indexOf(n)<0)n='home';
V.forEach(function(v){$('#v-'+v).classList.toggle('on',v===n)});
$$('nav .pill').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')==='#'+n)});
document.title=T[n];scrollTo({top:0,behavior:'instant'});q()}
addEventListener('hashchange',route);route()}else f();
})();