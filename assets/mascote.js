/* Drakomanico Academy - Nyx 1.2: expressões, descanso e coleção */
(() => {
  'use strict';
  const host=document.querySelector('.topstatus');
  if(!host)return;
  const pref='drakomanico-mascot-enabled', wardrobeKey='drakomanico-nyx-outfit-v1';
  const outfits=[{id:'classic',name:'Gótica clássica',lvl:1,mark:'♡'},{id:'amethyst',name:'Laço de ametista',lvl:3,mark:'✦'},{id:'emerald',name:'Broche esmeralda',lvl:6,mark:'◆'},{id:'crimson',name:'Rosa carmesim',lvl:9,mark:'✿'},{id:'royal',name:'Coroa arcana',lvl:11,mark:'♛'}];
  let selected='classic';try{selected=localStorage.getItem(wardrobeKey)||'classic'}catch{}
  function allowed(id,lvl=level()){return outfits.some(o=>o.id===id&&lvl>=o.lvl)}
  function activeOutfit(){return outfits.find(o=>o.id===selected&&allowed(o.id))||outfits[0]}
  function equip(id){if(!allowed(id))return false;selected=id;try{localStorage.setItem(wardrobeKey,id)}catch{}return true}
  function syncOutfit(){if(!allowed(selected)){equip('classic')}const o=activeOutfit();popup.dataset.outfit=o.id;popup.querySelector('.nyx-accessory').textContent=o.mark;}
  let enabled=true;
  try{enabled=localStorage.getItem(pref)!=='0'}catch{}
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const button=document.createElement('button');
  button.id='mascot-toggle';button.type='button';
  host.append(button);
  const popup=document.createElement('aside');
  popup.id='mascot-popup';popup.hidden=true;
  popup.setAttribute('aria-label','Nyx, mascote da academia');
  popup.innerHTML='<div class="mascot-face" aria-hidden="true"><div class="mascot-pose"></div><img class="mascot-dance" alt="" hidden><span class="nyx-accessory" aria-hidden="true"></span><span class="nyx-zzz" aria-hidden="true">zZz</span></div><div class="mascot-copy"><strong>NYX ✦</strong><div class="mascot-message" role="status" aria-live="polite" aria-atomic="true"></div></div><button type="button" class="mascot-close" aria-label="Fechar mensagem da mascote">×</button>';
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
    victory:['Aaa! Chefão derrotado! Parabéns por completar o desafio!'],
    teacher:['Dica da profe Nyx: tenta explicar o conceito com tuas próprias palavras.','Divide o assunto em partes menores e experimenta cada uma.'],
    witch:['Que as runas do conhecimento estejam contigo! 🪄','Calma, lê cada questão com atenção. Tu consegue!'],
    sleep:['Zzz... Nyx e o gatinho estão descansando. Volta quando quiser.'],
    wake:['De volta à jornada? O gatinho e eu estamos contigo!'],
    outfit:['Look novo equipado! Gostou? 💜']
  };
  const style={
    welcome:[3,false],study:[0,true],focus:[0,false,'special'],video:[0,false,'special'],lab:[0,false,'special'],
    correct:[2,true],wrong:[1,false],exam:[2,false,'special'],passed:[2,true],
    labDone:[2,true],retry:[1,false],level:[2,true],victory:[2,true],teacher:[0,false,'special'],witch:[2,false,'special'],sleep:[1,false,'special'],wake:[3,false],outfit:[3,false]
  };
  const cursors={};
  let timer=0,kind='welcome',lastStudyMessage=0,studyTime=0,lastActivity=Date.now(),idleShown=false;
  function hide(){clearTimeout(timer);popup.hidden=true;dance.removeAttribute('src');dance.hidden=true;pose.hidden=false}
  function refresh(){button.setAttribute('aria-pressed',String(enabled));button.setAttribute('aria-label',enabled?'Desativar mascote Nyx':'Ativar mascote Nyx');button.title=enabled?'Desativar mascote Nyx':'Ativar mascote Nyx';button.textContent=enabled?'♡':'♧'}
  function art(){const [frame,animated,special]=style[kind];pose.classList.toggle('nyx-special-pose',!!special);pose.style.backgroundPosition=(frame*100/(special?2:3))+'% 50%';syncOutfit();const play=animated&&!motion.matches;pose.hidden=play;dance.hidden=!play;if(play){if(!dance.getAttribute('src'))dance.src=gifUrl}else dance.removeAttribute('src')}
  dance.addEventListener('error',()=>{dance.hidden=true;pose.hidden=false});
  function show(type,detail){
    if(!enabled||document.hidden||!style[type])return;
    clearTimeout(timer);kind=type;popup.dataset.kind=kind;
    const list=phrases[type];let message=type==='level'?'LEVEL UP! Nível '+detail+' conquistado! 💜':list[(cursors[type]=(cursors[type]??-1)+1)%list.length];
    popup.hidden=false;msg.textContent=message;art();
    timer=setTimeout(hide,['level','victory','sleep'].includes(type)?6500:4500);
  }
  function navigate(){hide();studyTime=0;lastActivity=Date.now();idleShown=false;syncOutfit();if(page==='module'){if(tab==='lesson'){lastStudyMessage=Date.now();show('study')}else if(tab==='lab')show('lab');else if(tab==='quiz')show('exam')}}
  button.addEventListener('click',()=>{enabled=!enabled;try{localStorage.setItem(pref,enabled?'1':'0')}catch{}refresh();if(!enabled)hide();else show('welcome')});
  popup.querySelector('.mascot-close').addEventListener('click',()=>{hide();button.focus()});
  motion.addEventListener?.('change',()=>{if(!popup.hidden)art()});
  document.addEventListener('visibilitychange',()=>{studyTime=0;lastActivity=Date.now();idleShown=false;if(document.hidden)hide()});
  function activity(){const wasIdle=idleShown;idleShown=false;lastActivity=Date.now();if(wasIdle&&kind==='sleep'&&!popup.hidden)hide()}
  for(const event of ['pointerdown','keydown','scroll'])document.addEventListener(event,activity,{passive:true,capture:true});
  document.addEventListener('click',e=>{if(e.target.closest('a.video'))show('video')});
  setInterval(()=>{if(!enabled||document.hidden||page==='final'||(page==='module'&&tab==='quiz')){studyTime=0;return}const idle=Date.now()-lastActivity;if(idle>=120000){studyTime=0;if(!idleShown&&popup.hidden){idleShown=true;show('sleep')}return}if(page!=='module'||tab!=='lesson'||idle>75000){studyTime=0;return}studyTime+=5;if(studyTime>=60&&Date.now()-lastStudyMessage>=90000&&popup.hidden){studyTime=0;lastStudyMessage=Date.now();show('focus')}},5000);
  function mountWardrobe(){
    syncOutfit();if(page!=='profile')return;
    let panel=document.getElementById('nyx-wardrobe');if(!panel){panel=document.createElement('section');panel.id='nyx-wardrobe';panel.className='panel';const target=document.querySelector('#view .metrics');if(target)target.after(panel);else document.querySelector('#view').append(panel)}
    const equipped=activeOutfit();panel.innerHTML='<div class="kicker">COMPANHEIRA DA JORNADA · ALFA 1.2</div><h2>✦ Coleção da Nyx</h2><p>Desbloqueia acessórios e cores conforme teu nível. Escolhe livremente os que já conquistou. Não altera XP nem respostas.</p><div class="nyx-wardrobe-grid">'+outfits.map(o=>{const unlocked=allowed(o.id),current=equipped.id===o.id;return '<button type="button" class="nyx-outfit-card" data-nyx-outfit="'+o.id+'" data-outfit="'+o.id+'" aria-pressed="'+current+'" '+(!unlocked?'disabled':'')+'><span class="nyx-card-art"><span class="nyx-card-mark">'+o.mark+'</span></span><strong>'+o.name+'</strong><span>'+ (current?'Equipado':unlocked?'Disponível':'Nível '+o.lvl+' · bloqueado')+'</span></button>'}).join('')+'</div><h3>Expressões da mascote</h3><p>Experimenta as reações sem alterar teu progresso.</p><div class="labcontrols"><button type="button" data-nyx-preview="teacher">📚 Professora</button><button type="button" data-nyx-preview="witch">🪄 Bruxinha</button><button type="button" data-nyx-preview="sleep">🌙 Descanso</button><button type="button" data-nyx-preview="correct">♡ Dancinha</button></div><p class="labnote" id="nyx-wardrobe-note" role="status"></p>';
  }
  document.addEventListener('click',e=>{const option=e.target.closest('[data-nyx-outfit]');if(option&&!option.disabled&&equip(option.dataset.nyxOutfit)){mountWardrobe();document.querySelector('[data-nyx-outfit="'+selected+'"]')?.focus();show('outfit');document.getElementById('nyx-wardrobe-note').textContent='Visual equipado.';return}const preview=e.target.closest('[data-nyx-preview]');if(preview&&page==='profile'){if(!enabled){document.getElementById('nyx-wardrobe-note').textContent='Ativa a mascote no botão ♡ do cabeçalho para experimentar.';return}show(preview.dataset.nyxPreview)}});
  window.academyMascot={show,navigate,mountWardrobe};
  refresh();mountWardrobe();
  let seen=false;try{seen=sessionStorage.getItem('drakomanico-mascot-welcome')==='1'}catch{}
  if(!seen&&enabled){setTimeout(()=>{if(page==='home'&&enabled&&!document.hidden){show('welcome');try{sessionStorage.setItem('drakomanico-mascot-welcome','1')}catch{}}},900)}
})();
