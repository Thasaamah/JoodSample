const $=id=>document.getElementById(id), q=new URLSearchParams(location.search);
const names=['Splash','Morning','Afternoon','Evening','Home dashboard','Offer details','My JOOD'], pages=['splash','morning','afternoon','evening','home','offer-details','my-jood'];
let screen=pages.includes(q.get('screen'))?q.get('screen'):'splash';
function stored(k,f){try{return localStorage.getItem(k)||f}catch{return f}}
$('lang').value=q.get('lang')||stored('jood-lang','en');$('theme').value=q.get('theme')||stored('jood-theme','light');
$('nav').innerHTML=names.map((n,i)=>`<button data-page="${pages[i]}">${String(i+1).padStart(2,'0')} · ${n}${i?' — planned':''}</button>`).join('');
function render(){let lang=$('lang').value||'en',theme=$('theme').value||'light';try{localStorage.setItem('jood-lang',lang);localStorage.setItem('jood-theme',theme)}catch{}; $('app').src=`screens/${screen}.html?lang=${lang}&theme=${theme}`;document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===screen))}
$('nav').onclick=e=>{if(e.target.dataset.page){screen=e.target.dataset.page;render()}};$('lang').onchange=$('theme').onchange=$('replay').onclick=render;$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():$('phone').requestFullscreen?.();render();
