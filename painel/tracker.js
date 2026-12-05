// Browser script served at /fx.js. First-party, no third parties, no typed text ever leaves the page:
// only page, referrer/UTM, time on page, scroll depth and the label of the link/button that was clicked.
export const TRACKER = `(()=>{try{
if(navigator.webdriver||/(^|;\\s*)fx_ign=1/.test(document.cookie)||location.pathname.indexOf('/dashboard')===0)return;
var rnd=function(){var a=new Uint8Array(12);crypto.getRandomValues(a);return Array.from(a,function(b){return b.toString(16).padStart(2,'0')}).join('')};
var ck=function(n){var m=document.cookie.match(new RegExp('(?:^|;\\\\s*)'+n+'=([a-f0-9]{24})'));return m&&m[1]};
var vid=ck('fx_vid')||rnd();document.cookie='fx_vid='+vid+'; Max-Age=31536000; Path=/; SameSite=Lax; Secure';
var sid,now=Date.now();try{var s=JSON.parse(sessionStorage.getItem('fx_s')||'null');sid=s&&now-s.t<1800000?s.id:rnd();sessionStorage.setItem('fx_s',JSON.stringify({id:sid,t:now}))}catch(e){sid=rnd()}
var send=function(body,beacon){var j=JSON.stringify(body);if(beacon&&navigator.sendBeacon){navigator.sendBeacon('/api/fx',new Blob([j],{type:'application/json'}));return}
fetch('/api/fx',{method:'POST',headers:{'content-type':'application/json'},body:j,keepalive:true,credentials:'same-origin'}).catch(function(){})};
var cur=null,clicks=[],maxScroll=0,visibleMs=0,shownAt=Date.now(),beats=0,timer=null,dirty=false;
var depth=function(){var h=document.documentElement,b=document.body,full=Math.max(h.scrollHeight,b?b.scrollHeight:0)-innerHeight;return full<=0?100:Math.min(100,Math.round((scrollY||h.scrollTop)/full*100))};
var spent=function(){return visibleMs+(document.visibilityState==='visible'?Date.now()-shownAt:0)};
var flush=function(beacon){if(!cur)return;send({t:'e',id:cur,vid:vid,dur:Math.round(spent()/1000),scroll:maxScroll,clicks:clicks.slice(-60)},beacon);dirty=false};
var beat=function(){clearTimeout(timer);if(beats>40)return;timer=setTimeout(function(){if(document.visibilityState==='visible'){beats++;flush(false)}beat()},beats<4?30000:60000)};
var view=function(){if(cur)flush(true);cur=rnd();clicks=[];maxScroll=depth();visibleMs=0;shownAt=Date.now();beats=0;
var q=new URLSearchParams(location.search),r=view.n++?'':document.referrer;try{if(r&&new URL(r).host===location.host)r=''}catch(e){r=''}
send({t:'v',id:cur,vid:vid,sid:sid,path:location.pathname+(location.hash&&location.hash.length<60?location.hash:''),title:document.title.slice(0,160),ref:r.slice(0,400),
utm_source:q.get('utm_source'),utm_medium:q.get('utm_medium'),utm_campaign:q.get('utm_campaign'),utm_term:q.get('utm_term'),utm_content:q.get('utm_content'),
lang:navigator.language,scr:screen.width+'x'+screen.height,tz:(Intl.DateTimeFormat().resolvedOptions().timeZone||'')});beat()};
view.n=0;
addEventListener('scroll',function(){var d=depth();if(d>maxScroll){maxScroll=d;dirty=true}},{passive:true});
document.addEventListener('click',function(ev){var el=ev.target&&ev.target.closest&&ev.target.closest('a,button,[role=button],summary,input[type=submit],input[type=button],input[type=checkbox],input[type=radio],select,label');if(!el)return;
var tag=el.tagName.toLowerCase(),label=(el.getAttribute('aria-label')||(tag==='input'?(el.type==='submit'||el.type==='button'?el.value:el.name||el.type):'')||el.innerText||el.title||el.getAttribute('alt')||el.id||'').replace(/\\s+/g,' ').trim().slice(0,80);
var href=el.getAttribute&&el.getAttribute('href')||'';if(href){try{var u=new URL(href,location.href);href=u.host===location.host?u.pathname+u.hash:u.host+u.pathname}catch(e){href=''}}
clicks.push({l:label,h:href.slice(0,160),k:tag,s:Math.round(spent()/1000),y:Math.round((ev.pageY||0)/Math.max(1,document.documentElement.scrollHeight)*100)});dirty=true;if(clicks.length%3===1)flush(false)},true);
document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden'){visibleMs+=Date.now()-shownAt;flush(true)}else{shownAt=Date.now()}});
addEventListener('pagehide',function(){flush(true)});
var lastPath=location.pathname+location.hash;var spa=function(){var p=location.pathname+location.hash;if(p!==lastPath){lastPath=p;view()}};
addEventListener('popstate',spa);addEventListener('hashchange',spa);
['pushState','replaceState'].forEach(function(k){var o=history[k];history[k]=function(){var r=o.apply(this,arguments);setTimeout(spa,0);return r}});
view();
}catch(e){}})();`;
