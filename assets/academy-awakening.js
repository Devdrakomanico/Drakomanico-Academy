/* Theme + accessible mobile navigation + global search shortcut. */
(()=>{
'use strict';
const sidebar=document.getElementById('sidebar'),toggle=document.getElementById('mobiletoggle'),backdrop=document.getElementById('academy-drawer-close'),main=document.querySelector('main'),viewEl=document.getElementById('view');
const media=window.matchMedia('(max-width:760px)');
function theme(p){return ['company','office','missions'].includes(p)?'company':['games','studio','agents'].includes(p)?'games':p==='grimoire'?'grimoire':'fundamentals'}
function syncDrawer(focus=false){
 const open=media.matches&&sidebar.classList.contains('open');
 if(!media.matches)sidebar.classList.remove('open');
 backdrop.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar navegação':'Abrir navegação');
 if('inert' in main)main.inert=open;
 if(open){sidebar.removeAttribute('aria-hidden');sidebar.inert=false;if(focus)sidebar.querySelector('button:not(:disabled)')?.focus()}
 else{sidebar.inert=media.matches;if(focus)toggle.focus()}
}
function closeDrawer(focus=true){sidebar.classList.remove('open');syncDrawer(focus)}
function apply(){const wasOpen=!backdrop.hidden;viewEl.dataset.theme=theme(page);syncDrawer(false);const active=[...sidebar.querySelectorAll('button.active')].at(-1);for(const b of sidebar.querySelectorAll('button')){if(b===active)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')}if(wasOpen&&backdrop.hidden)viewEl.focus({preventScroll:true})}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b===toggle)syncDrawer(true);else if(b?.id==='academy-search'&&page==='grimoire')document.getElementById('grim-query')?.focus()});
backdrop.addEventListener('click',()=>closeDrawer());
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&media.matches&&sidebar.classList.contains('open')){e.preventDefault();closeDrawer();return}
 if(e.key==='Tab'&&media.matches&&sidebar.classList.contains('open')){const items=[...sidebar.querySelectorAll('button:not(:disabled)')];if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}return}
 if(e.key==='/'&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&!e.repeat&&!e.target.closest('input,textarea,select,[contenteditable],button,a')&&!(quiz&&!quiz.finished)){
  e.preventDefault();navigate('grimoire');if(page==='grimoire')document.getElementById('grim-query')?.focus();
 }
});

media.addEventListener?.('change',()=>syncDrawer(false));
window.academyAwakening={apply,theme,closeDrawer};apply();
})();
