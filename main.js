(function(){
var b=document.getElementById('mb'),m=document.getElementById('menu');
if(!b||!m)return;
function set(o){m.hidden=!o;b.setAttribute('aria-expanded',o?'true':'false');b.querySelector('span').textContent=o?'Close':'Menu';document.body.style.overflow=o?'hidden':'';if(o){var f=m.querySelector('a:not([style*="none"])');f&&f.focus()}}
b.addEventListener('click',function(){set(m.hidden)});
m.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!m.hidden){set(false);b.focus()}});
})();
