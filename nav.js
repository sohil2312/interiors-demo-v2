/* Sutar & Co. header: open or closed status, menu button, current-section link. One IIFE, no libraries. */
(()=>{const c=document.getElementById('clock'),st=location.search.includes('static');
/* open or closed from Asia/Kolkata time; hours are the ones in the enquiry card (Mon to Sat, 10 am to 7 pm) */
const live=()=>{const n=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Kolkata'})),d=n.getDay(),m=n.getHours()*60+n.getMinutes(),open=d>=1&&d<=6&&m>=600&&m<1140;
  c.textContent=open?'Open now, until 7 pm':(d===0||(d===6&&m>=1140)?'Closed, opens Monday 10 am':'Closed, opens 10 am');c.hidden=false};
if(st){c.textContent='Open now, until 7 pm';c.hidden=false}else{live();setInterval(live,60000)}
const b=document.querySelector('.c-nav .menu'),d=document.getElementById('drawer');
const set=o=>{b.setAttribute('aria-expanded',String(o));b.setAttribute('aria-label',o?'Close menu':'Open menu');d.hidden=!o};
b.addEventListener('click',()=>set(b.getAttribute('aria-expanded')!=='true'));
d.addEventListener('click',e=>{if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&b.getAttribute('aria-expanded')==='true'){set(false);b.focus()}});
/* the link for the section being read carries aria-current; none while the hero is on screen */
const links=[...document.querySelectorAll('.c-nav .links a,.c-nav .drawer a')],tg=l=>document.querySelector(l.getAttribute('href'));
let tick=0;const spy=()=>{tick=0;let cur=null;[...new Set(links.map(l=>l.getAttribute('href')))].forEach(h=>{const t=document.querySelector(h);if(t&&t.getBoundingClientRect().top<=Math.max(120,innerHeight*.3))cur=!cur||t.getBoundingClientRect().top>=document.querySelector(cur).getBoundingClientRect().top?h:cur});
  links.forEach(l=>l.getAttribute('href')===cur?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'))};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(spy)},{passive:true});addEventListener('hashchange',spy);spy();})();
