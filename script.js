/* JOSVEXA TECHNOLOGY - scripts */
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var ic={a:'<path d="M3 5h18v12H3zM8 21h8M12 17v4"/>',b:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',c:'<path d="M4 4h16v16H4zM4 10h16M10 10v10"/>',d:'<circle cx="12" cy="12" r="9"/><path d="M8 15l4-8 4 8M9.5 13h5"/>',e:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',f:'<path d="M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14"/>',g:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',h:'<path d="M3 20l5-5M14 3l7 7-9 9-7-7zM17 6l1-3"/>'};
var SV=[['a','Web Development','Websites za kisasa, za haraka na zinazofanya kazi kwenye kila kifaa.'],['b','App Development','Apps za simu zenye uzoefu laini kwa watumiaji.'],['c','UI/UX Design','Miundo inayoeleweka, nzuri na rahisi kutumia.'],['d','Logo &amp; Branding','Utambulisho wa biashara unaobaki kwenye kumbukumbu.'],['e','AI Solutions','Automation na akili bandia kurahisisha kazi.'],['f','Software Development','Mifumo maalum kwa mahitaji ya biashara yako.'],['g','Digital Solutions','Suluhisho kamili za kuhamisha biashara mtandaoni.'],['h','Tech Consulting','Ushauri wa kuchagua teknolojia sahihi.']];
var SI=[['p4','center'],['p2','30%'],['p3','75%'],['p5','40%'],['p3','20%'],['p4','10%'],['p1','center'],['ph','top']];
$('#sv').innerHTML=SV.map(function(s,i){return'<div class="card sc"><div class="sw"><div class="sim" style="background:linear-gradient(180deg,transparent 40%,rgba(10,18,40,.9)),var(--'+SI[i][0]+') center '+SI[i][1]+'/cover"></div></div><div class="bd"><svg viewBox="0 0 24 24">'+ic[s[0]]+'</svg><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div></div>'}).join('');
var TS=['HTML5','CSS3','JavaScript','Firebase','React','Python','GitHub','Figma'],mh=TS.concat(TS).map(function(t){return'<span>'+t+'</span>'}).join('');$('#mq').innerHTML=mh+mh;
var ST=[['Discover','Tunasikiliza na kuelewa lengo.'],['Planning','Tunapanga mpango na ratiba.'],['Design','Tunachora muonekano.'],['Development','Tunajenga bidhaa.'],['Testing','Tunajaribu kila kitu.'],['Launch','Tunazindua na kusaidia.']];
$('#st').innerHTML=ST.map(function(s){return'<div class="step rv"><h3>'+s[0]+'</h3><p>'+s[1]+'</p></div>'}).join('');
var PJ=[['Website','Demo: Duka la Mtandaoni','Website ya kuuza bidhaa yenye cart na malipo ya mfano.',4,'center'],['Website','Demo: Shule Portal','Website ya shule yenye matangazo na matokeo.',1,'center'],['App','Demo: Fitness App','Muundo wa app ya mazoezi na lishe.',2,'30%'],['App','Demo: Security App','App yenye ulinzi na akili bandia.',3,'25%'],['Logo','Demo: Brand ya Kampuni','Logo na brand kit kwa kampuni.',5,'40%'],['UI/UX','Demo: Dashboard ya Fedha','UI ya dashboard yenye chati na ripoti.',3,'75%']];
function bg(p){return'linear-gradient(180deg,transparent 40%,rgba(4,7,15,.8)),var(--p'+p[3]+') center '+p[4]+'/cover'}
var sd=$('#sld');sd.innerHTML=PJ.slice(0,4).map(function(p,i){return'<div class="sl'+(i?'':' on')+'" style="background:'+bg(p)+'"><h3>'+p[1]+'</h3></div>'}).join('');
var si=0;setInterval(function(){var s=$$('.sl');s[si].classList.remove('on');si=(si+1)%s.length;s[si].classList.add('on')},3500);
var cats=['Zote','Website','App','Logo','UI/UX'];$('#fl').innerHTML=cats.map(function(c,i){return'<button class="'+(i?'':'on')+'">'+c+'</button>'}).join('');
function rp(f){$('#pj').innerHTML=PJ.map(function(p,i){return(f=='Zote'||f==p[0])?'<div class="card pj" data-i="'+i+'"><div class="w"><div class="im" style="background:'+bg(p)+'"></div></div><div class="t"><span class="tag">'+p[0]+' (demo)</span><h3 style="margin:10px 0 6px">'+p[1]+'</h3><p>'+p[2]+'</p><a class="btn g sm" style="margin-top:14px">View Project</a></div></div>':''}).join('')}rp('Zote');
$('#fl').onclick=function(e){if(e.target.tagName!='BUTTON')return;$$('#fl button').forEach(function(b){b.classList.remove('on')});e.target.classList.add('on');rp(e.target.textContent)};
$('#pj').onclick=function(e){var c=e.target.closest('.pj');if(!c)return;var p=PJ[c.dataset.i];$('#lbi').style.background=bg(p);$('#lbt').innerHTML='<b>'+p[1]+'</b><br>'+p[2]+' Hii ni project ya mfano.';$('#lb').classList.add('on')};
$('#lb').onclick=function(){this.classList.remove('on')};
/* routing */
var ids=['home','about','services','portfolio','contact'],sc;
function route(){var h=(location.hash||'#home').slice(1);if(ids.indexOf(h)<0)h='nf';$$('.page').forEach(function(p){p.classList.remove('on')});$('#'+h).classList.add('on');$$('.hd a.l,.menu a.l').forEach(function(a){a.classList.toggle('on',a.getAttribute('href')=='#'+h)});$('#mn2').classList.remove('on');$('#bt').classList.remove('on');scrollTo(0,0);setTimeout(obs,50);if(h=='home')scramble($('#scr'),'Tunajenga')}
addEventListener('hashchange',route);
$('#bt').onclick=function(){this.classList.toggle('on');$('#mn2').classList.toggle('on')};
function scramble(el,t){var n=0,ch='01<>/{}#$%',iv=setInterval(function(){el.textContent=t.split('').map(function(c,i){return i<n?c:ch[Math.random()*ch.length|0]}).join('');if(++n>t.length){clearInterval(iv);el.textContent=t}},60)}
/* reveal + counters */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');$$('[data-n]',e.target);[].forEach.call(e.target.querySelectorAll('[data-n]'),cnt);io.unobserve(e.target)}})},{threshold:.15});
function obs(){$$('.page.on .rv').forEach(function(e,i){e.style.transitionDelay=(e.classList.contains('step')?i*90:0)+'ms';io.observe(e)})}
function cnt(el){if(el.done)return;el.done=1;var t=+el.dataset.n,v=0,iv=setInterval(function(){v+=Math.max(1,t/30)|0||1;if(v>=t){v=t;clearInterval(iv)}el.textContent=v},40)}
/* testimonials */

/* contact */
function msg(){return'Jina: '+$('#n').value+'\nEmail: '+$('#e').value+'\n\n'+$('#m').value}
function ok(){return $('#cf').reportValidity()}
$('#sw').onclick=function(){if(ok())open('https://wa.me/255772991908?text='+encodeURIComponent(msg()),'_blank')};
$('#se').onclick=function(){if(ok())location.href='mailto:josvexatechnology@gmail.com?subject='+encodeURIComponent('Ujumbe kutoka website: '+$('#n').value)+'&body='+encodeURIComponent(msg())};
/* effects */
var tp=$('#top');addEventListener('scroll',function(){tp.classList.toggle('on',scrollY>500)});tp.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
var sp=$('#spot');addEventListener('mousemove',function(e){sp.style.left=e.clientX+'px';sp.style.top=e.clientY+'px';var l=$('#lap');if(l){var x=(e.clientX/innerWidth-.5),y=(e.clientY/innerHeight-.5);l.style.transform='rotateY('+x*22+'deg) rotateX('+-y*16+'deg)'}});
document.addEventListener('mousemove',function(e){var b=e.target.closest&&e.target.closest('.mg');if(b){var r=b.getBoundingClientRect();b.style.transform='translate('+(e.clientX-r.left-r.width/2)*.25+'px,'+(e.clientY-r.top-r.height/2)*.25+'px)'}else $$('.mg').forEach(function(x){x.style.transform=''})});
var cv=$('#fx'),cx=cv.getContext('2d'),P=[];function rs(){cv.width=innerWidth;cv.height=innerHeight}rs();addEventListener('resize',rs);
for(var i=0;i<70;i++)P.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.4,vy:(Math.random()-.5)*.4});
(function an(){cx.clearRect(0,0,cv.width,cv.height);P.forEach(function(p,i){p.x=(p.x+p.vx+cv.width)%cv.width;p.y=(p.y+p.vy+cv.height)%cv.height;cx.fillStyle='rgba(34,224,255,.6)';cx.fillRect(p.x,p.y,2,2);for(var j=i+1;j<P.length;j++){var d=Math.hypot(p.x-P[j].x,p.y-P[j].y);if(d<110){cx.strokeStyle='rgba(47,140,255,'+(.18-d/700)+')';cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(P[j].x,P[j].y);cx.stroke()}}});requestAnimationFrame(an)})();
(function(){var n=0,e=document.getElementById('lp'),iv=setInterval(function(){n=Math.min(100,n+4);e.textContent=n+'%';if(n>=100)clearInterval(iv)},95)})();addEventListener('load',function(){setTimeout(function(){$('#pre').classList.add('off')},2700)});

var TK={Frontend:['HTML5','CSS3','JavaScript','React'],Backend:['Python','Firebase','Node.js'],Design:['Figma','UI/UX','Branding'],Tools:['GitHub','VS Code','Git']};
$('#tb').innerHTML=Object.keys(TK).map(function(k,i){return'<button class="'+(i?'':'on')+'">'+k+'</button>'}).join('');
function tl(k){$('#tl').innerHTML=TK[k].map(function(t){return'<div>'+t+'</div>'}).join('')}tl('Frontend');
$('#tb').onclick=function(e){if(e.target.tagName!='BUTTON')return;$$('#tb button').forEach(function(b){b.classList.remove('on')});e.target.classList.add('on');tl(e.target.textContent)};
$('#sv2').innerHTML=$('#sv').innerHTML;
$('#pjh').innerHTML=$$('#pj .pj').slice(0,3).map(function(e){return e.outerHTML}).join('');$('#pjh').onclick=$('#pj').onclick;
function ceo(){return'<div class="ceo"><div><div class="ph"><img alt="Joseph G. Mwena"><svg viewBox="0 0 100 100"><circle cx="50" cy="34" r="19"/><path d="M12 100c0-26 16-40 38-40s38 14 38 40z"/></svg></div><label>Weka picha ya CEO<input type="file" class="phf" accept="image/*" hidden></label></div><div><span class="pill">Founder &amp; CEO</span><h3>JOSEPH G. MWENA</h3><div class="r">CEO, JOSVEXA TECHNOLOGY</div><p class="q">Teknolojia ni zana ya kujenga maisha bora. Tunaiweka mikononi mwa kila biashara inayotaka kusonga mbele.</p><p style="margin-top:14px">Joseph anaongoza maono ya JOSVEXA TECHNOLOGY: kuunganisha ubunifu, uhandisi na biashara ili kila mradi ubebe utambulisho wa wataalamu.</p><a class="btn mg" style="margin-top:18px" href="#contact">Wasiliana naye</a></div></div>'}
$$('.ceoslot').forEach(function(e){e.innerHTML=ceo()});
function setPh(u){$$('.ph img').forEach(function(i){i.src=u});$$('.ph').forEach(function(p){p.classList.add('has')})}
try{var sv=localStorage.getItem('ceo');if(sv)setPh(sv)}catch(e){}
$$('.phf').forEach(function(inp){inp.onchange=function(){var f=this.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var im=new Image();im.onload=function(){var c=document.createElement('canvas'),k=Math.min(1,600/im.width);c.width=im.width*k;c.height=im.height*k;c.getContext('2d').drawImage(im,0,0,c.width,c.height);var u=c.toDataURL('image/jpeg',.85);setPh(u);try{localStorage.setItem('ceo',u)}catch(e){}};im.src=r.result};r.readAsDataURL(f)}});

function av(bgc,sk,hr,sh,long,gl){return'<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="'+bgc+'"/><path d="M8 100c0-24 18-34 42-34s42 10 42 34z" fill="'+sh+'"/><rect x="43" y="55" width="14" height="16" fill="'+sk+'" opacity=".85"/>'+(long?'<ellipse cx="50" cy="44" rx="24" ry="29" fill="'+hr+'"/>':'')+'<ellipse cx="50" cy="42" rx="17" ry="20" fill="'+sk+'"/><path d="M32 41c0-17 8-23 18-23s18 6 18 23c-4-9-10-13-18-13s-14 4-18 13z" fill="'+hr+'"/><circle cx="44" cy="43" r="1.8" fill="#222"/><circle cx="56" cy="43" r="1.8" fill="#222"/><path d="M45 51q5 4 10 0" stroke="#7a3b2e" stroke-width="1.6" fill="none"/>'+(gl?'<g fill="none" stroke="#111" stroke-width="1.4"><rect x="38" y="39" width="11" height="8" rx="2"/><rect x="51" y="39" width="11" height="8" rx="2"/><path d="M49 42h2"/></g>':'')+'</svg>'}
var TC=[[av('#1b3a7a','#f0c4a0','#2a1a14','#2f8cff',1,0),'Amina K.','Mkurugenzi, Duka la Mfano','Website yetu mpya imeleta wateja wengi zaidi na inaonekana ya kisasa kabisa.'],[av('#3b2a7a','#c98f66','#111','#7c5cff',0,0),'Daniel M.','Mmiliki, Biashara ya Mfano','Walielewa tunachotaka na wakakitekeleza kwa wakati. Mawasiliano ni ya haraka.'],[av('#0f4a5a','#e3b08a','#3a2a1a','#22e0ff',0,1),'Neema S.','Meneja, Shule ya Mfano','Muundo wa app ni safi na rahisi kutumia. Tunawapendekeza.']];

var TD=[['Mteja wa JOSVEXA','Mmiliki wa biashara','Website yetu mpya imeleta wateja wengi zaidi na inaonekana ya kisasa kabisa.'],['Mteja wa JOSVEXA','Meneja wa mradi','Walielewa tunachotaka na wakakitekeleza kwa wakati. Mawasiliano ni ya haraka.'],['Mteja wa JOSVEXA','Mwanzilishi wa startup','Muundo wa app ni safi na rahisi kutumia. Tunawapendekeza.']];
function sh(t,i){return'<div class="ts"><div class="tcard"><div class="tp" style="background:var(--t'+i+') center/cover"></div><div class="tb"><div class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div><p class="q">'+t[2]+'</p><b>'+t[0]+'</b><small>'+t[1]+'</small><em>Maoni ya mfano</em></div></div></div>'}
var trk=$('#trk');trk.innerHTML=TD.map(sh).join('')+sh(TD[0],0);
$('#dts').innerHTML=TD.map(function(t,i){return'<button aria-label="Maoni '+(i+1)+'"></button>'}).join('');
var ci=0,hv=false;
function dots(){$$('#dts button').forEach(function(b,i){b.classList.toggle('on',i==ci%TD.length)})}
function bar(){var p=$('#pbi');p.style.animation='none';p.offsetWidth;p.style.animation='pbar 5s linear forwards'}
function go(n){trk.style.transition='transform .9s cubic-bezier(.65,0,.25,1)';trk.style.transform='translateX(-'+n*100+'%)';ci=n;dots();bar()}
trk.addEventListener('transitionend',function(){if(ci>=TD.length){trk.style.transition='none';trk.style.transform='translateX(0)';ci=0;dots()}});
$('#dts').onclick=function(e){var b=e.target.closest('button');if(b)go($$('#dts button').indexOf(b))};
$('#tsl').onmouseenter=function(){hv=true};$('#tsl').onmouseleave=function(){hv=false};
dots();bar();setInterval(function(){if(!hv)go(ci+1)},5000);
var WY=[['a','Muundo wa kisasa','Dark, premium na rahisi kutumia.'],['f','Code safi','Mifumo imara na ya haraka.'],['e','Akili bandia','Automation inayookoa muda.'],['g','Mawasiliano ya haraka','WhatsApp na email kila siku.'],['h','Ushauri wa kitaalamu','Tunakuongoza kuchagua teknolojia sahihi.'],['d','Brand yenye nguvu','Utambulisho unaokumbukwa.']];
$('#wy').innerHTML=WY.map(function(w){return'<div class="card"><svg viewBox="0 0 24 24">'+ic[w[0]]+'</svg><h3>'+w[1]+'</h3><p>'+w[2]+'</p></div>'}).join('');
var IN=['Biashara na Maduka','Elimu na Shule','Afya','Fedha','Usafirishaji','Migahawa na Hoteli','Utalii','Kilimo'];$('#ind').innerHTML=IN.map(function(x){return'<span>'+x+'</span>'}).join('');
var vd=$('#vid');if(vd){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=vd.play();if(p&&p.catch)p.catch(function(){})}else vd.pause()})},{threshold:.4}).observe(vd);$('#snd').onclick=function(){vd.muted=!vd.muted;this.textContent=vd.muted?'Washa sauti':'Zima sauti'}}
document.addEventListener('click',function(e){var b=e.target.closest('[data-sc]');if(b){var t=document.getElementById(b.dataset.sc);if(t)t.scrollIntoView({behavior:'smooth',block:'center'})}});
addEventListener('scroll',function(){var h=document.documentElement;$('#pgb').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'});
route();
