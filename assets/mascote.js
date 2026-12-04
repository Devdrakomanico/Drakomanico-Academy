/* Drakomanico Academy - Nyx, feedback visual local */
(() => {
  'use strict';
  const host=document.querySelector('.topstatus');
  if(!host)return;
  const pref='drakomanico-mascot-enabled';
  let enabled=true;
  try{enabled=localStorage.getItem(pref)!=='0'}catch{}
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const button=document.createElement('button');
  button.id='mascot-toggle';button.type='button';
  host.append(button);
  const popup=document.createElement('aside');
  popup.id='mascot-popup';popup.hidden=true;
  popup.setAttribute('aria-label','Nyx, mascote da academia');
  popup.innerHTML='<div class="mascot-face" aria-hidden="true"><div class="mascot-pose"></div><img class="mascot-dance" alt="" hidden></div><div class="mascot-copy"><strong>NYX ✦</strong><div class="mascot-message" role="status" aria-live="polite" aria-atomic="true"></div></div><button type="button" class="mascot-close" aria-label="Fechar mensagem da mascote">×</button>';
  document.body.append(popup);
  const pose=popup.querySelector('.mascot-pose'),dance=popup.querySelector('.mascot-dance'),msg=popup.querySelector('.mascot-message');
  const gifUrl=new URL('mascote-gotica.gif',document.currentScript.src).href;
  const phrases={
    welcome:['Boas-vindas à academia! Bora desbloquear conhecimento?','Preparado para mais uma jornada? Eu tô torcendo por ti!'],
    study:['Você está estudando! Que bom! 💜','Um conceito de cada vez. Continua assim!','Mais um pouquinho de conhecimento para a tua build!'],
    focus:['Olha só, tu segue na jornada! Continua assim!','Até os grandes devs começaram pelos fundamentos. 💜'],
    video:['Boa sessão de estudo! Tenta anotar os pontos importantes.'],
    lab:['Hora de colocar as mãos no código!','Experimenta os controles! É assim que a gente aprende.'],
    correct:['Acertou! Dancinha da vitória! ♡','Muito bem! Essa runa foi desbloqueada!','Boa! Mais um conceito dominado!'],
    wrong:['Tudo bem! Lê a explicação e tenta aprender com ela. 💜','Errar faz parte. A próxima é uma nova chance!'],
    exam:['Boa sorte! Confia no que estudou.'],
    passed:['Portal concluído! Orgulho de ti!','Mais uma missão vencida! Continua nessa jornada.'],
    labDone:['Prática concluída! +25 XP, merecido!'],
    retry:['Ainda não foi desta vez. Revisa o conteúdo e tenta novamente!'],
    victory:['Aaa! Chefão derrotado! Parabéns por completar o desafio!']
  };
  const style={
    welcome:[3,false],study:[0,true],focus:[0,false],video:[0,false],lab:[0,false],
    correct:[2,true],wrong:[1,false],exam:[3,false],passed:[2,true],
    labDone:[2,true],retry:[1,false],level:[2,true],victory:[2,true]
  };
  const cursors={};
  let timer=0,kind='welcome',lastStudyMessage=0,studyTime=0,lastActivity=Date.now();
  function hide(){clearTimeout(timer);popup.hidden=true;dance.removeAttribute('src');dance.hidden=true;pose.hidden=false}
  function refresh(){button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'Desativar mascote Nyx':'Ativar mascote Nyx');button.title=enabled?'Desativar mascote Nyx':'Ativar mascote Nyx';button.textContent=enabled?'♡':'♧'}
  function art(){const [frame,animated]=style[kind];pose.style.backgroundPosition=(frame*100/3)+'% 50%';const play=animated&&!motion.matches;pose.hidden=play;dance.hidden=!play;if(play){if(!dance.getAttribute('src'))dance.src=gifUrl}else dance.removeAttribute('src')}
  dance.addEventListener('error',()=>{dance.hidden=true;pose.hidden=false});
  function show(type,detail){
    if(!enabled||document.hidden||!style[type])return;
    clearTimeout(timer);kind=type;popup.dataset.kind=kind;
    const list=phrases[type];let message=type==='level'?'LEVEL UP! Nível '+detail+' conquistado! 💜':list[(cursors[type]=(cursors[type]??-1)+1)%list.length];
    popup.hidden=false;msg.textContent=message;art();
    timer=setTimeout(hide,['level','victory'].includes(type)?6500:4500);
  }
  function navigate(){hide();studyTime=0;lastActivity=Date.now();if(page==='module'){if(tab==='lesson'){lastStudyMessage=Date.now();show('study')}else if(tab==='lab')show('lab');else if(tab==='quiz')show('exam')}}
  button.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(pref,enabled?'1':'0')}catch{}refresh();if(!enabled)hide();else show('welcome')});
  popup.querySelector('.mascot-close').addEventListener('click',()=>{hide();button.focus()});
  motion.addEventListener?.('change',()=>{if(!popup.hidden)art()});
  document.addEventListener('visibilitychange',()=>{studyTime=0;lastActivity=Date.now();if(document.hidden)hide()});
  for(const event of ['pointerdown','keydown','scroll'])document.addEventListener(event,()=>{lastActivity=Date.now()},{passive:true,capture:true});
  document.addEventListener('click',e=>{if(e.target.closest('a.video'))show('video')});
  setInterval(()=>{if(!enabled||document.hidden||page!=='module'||tab!=='lesson'||Date.now()-lastActivity>75000){studyTime=0;return}studyTime+=5;if(studyTime>=60&&Date.now()-lastStudyMessage>=90000&&popup.hidden){studyTime=0;lastStudyMessage=Date.now();show('focus')}},5000);
  window.academyMascot={show,navigate};
  refresh();
  let seen=false;try{seen=sessionStorage.getItem('drakomanico-mascot-welcome')==='1'}catch{}
  if(!seen&&enabled){setTimeout(()=>{if(page==='home'&&enabled&&!document.hidden){show('welcome');try{sessionStorage.setItem('drakomanico-mascot-welcome','1')}catch{}}},900)}
})();
