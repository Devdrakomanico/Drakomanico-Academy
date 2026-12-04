/* Nyx 1.3 | feedback visual, coleção e companheiros */
(() => {
  'use strict';
  const host=document.querySelector('.topstatus');
  if(!host)return;
  const pref='drakomanico-mascot-enabled', wardrobeKey='drakomanico-nyx-outfit-v1', secretKey='drakomanico-nyx-secrets-v1';
  function get(k,f){try{return localStorage.getItem(k)??f}catch{return f}}
  function put(k,v){try{localStorage.setItem(k,v)}catch{}}
  const outfits=[
    {id:'classic',name:'Gótica clássica',lvl:1,mark:'♡',desc:'Vestido preto e laço rosa'},
    {id:'amethyst',name:'Bruxa de ametista',lvl:3,mark:'✦',desc:'Chapéu pontudo e vestido violeta'},
    {id:'emerald',name:'Alquimista esmeralda',lvl:6,mark:'◆',desc:'Casaco longo, frasco e tons verdes'},
    {id:'crimson',name:'Dama carmesim',lvl:9,mark:'✿',desc:'Vestido vitoriano e rosa vermelha'},
    {id:'royal',name:'Rainha arcana',lvl:11,mark:'♛',desc:'Coroa, capa dourada e cetro'}
  ];
  const topics=[
    ['Lógica','Divide a solução em entrada, processamento e saída.','Testa valores nos limites da regra, não só os casos fáceis.'],
    ['Gestão','Uma tarefa boa tem objetivo e critérios de aceite.','No Kanban, mover o card não substitui a revisão.'],
    ['Git','Commits pequenos e claros ajudam toda a equipe.','Pratica numa branch fictícia; nunca envia segredos ao Git.'],
    ['Ambientes','Testa em homologação antes de publicar para clientes.','Confere qual versão está em cada ambiente antes de agir.'],
    ['APIs','Observa o método, o status e o corpo da resposta.','Um erro 4xx e um 5xx pedem investigações diferentes.'],
    ['Front-end','Experimenta responsividade, foco do teclado e contraste.','Uma animação precisa ajudar o usuário, não esconder informação.'],
    ['Backend','Valida dados e permissões também no servidor.','Pensa nas regras de negócio antes de escolher uma linguagem.'],
    ['Deploy','Uma entrega segura tem testes, aprovação e plano de rollback.','Um build bem-sucedido não substitui a validação da versão.'],
    ['Qualidade','Reproduz o problema e registra as evidências antes de corrigir.','Testa o caminho feliz e também os casos de falha.'],
    ['IA','Dá ao agente contexto, limites e critérios de aceite.','Revisa o diff e testa o resultado antes de aceitar o código.']
  ];
  let selected=get(wardrobeKey,'classic'),enabled=get(pref,'1')!=='0',secrets=new Set();
  try{const a=JSON.parse(get(secretKey,'[]'));if(Array.isArray(a))secrets=new Set(a.filter(x=>['star','cat'].includes(x)))}catch{}
  const allowed=(id,lvl=level())=>outfits.some(o=>o.id===id&&lvl>=o.lvl);
  const activeOutfit=()=>outfits.find(o=>o.id===selected&&allowed(o.id))||outfits[0];
  function equip(id){if(!allowed(id))return false;selected=id;put(wardrobeKey,id);return true}
  function discover(id){if(secrets.has(id))return false;secrets.add(id);put(secretKey,JSON.stringify([...secrets]));return true}
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const toggle=document.createElement('button'),summon=document.createElement('button');
  toggle.id='mascot-toggle';toggle.type='button';summon.id='nyx-summon';summon.type='button';summon.textContent='Nyx';summon.title='Conversar com Nyx';host.append(summon,toggle);
  const popup=document.createElement('aside');popup.id='mascot-popup';popup.hidden=true;popup.setAttribute('aria-label','Nyx, mascote da academia');
  popup.innerHTML='<button type="button" class="mascot-face" aria-label="Interagir com Nyx"><span class="mascot-pose"></span><img class="mascot-dance" alt="" hidden><span class="nyx-look" hidden></span><span class="nyx-accessory" aria-hidden="true"></span><span class="nyx-zzz" aria-hidden="true">zZz</span></button><div class="mascot-copy"><strong>NYX ✦ <span class="nyx-combo" hidden></span></strong><div class="mascot-message" role="status" aria-live="polite" aria-atomic="true"></div></div><button type="button" class="mascot-close" aria-label="Fechar mensagem da mascote">×</button>';
  document.body.append(popup);
  const face=popup.querySelector('.mascot-face'),pose=popup.querySelector('.mascot-pose'),dance=popup.querySelector('.mascot-dance'),look=popup.querySelector('.nyx-look'),msg=popup.querySelector('.mascot-message'),comboLabel=popup.querySelector('.nyx-combo');
  const gifUrl=new URL('mascote-gotica.gif',document.currentScript.src).href;
  const phrases={
    welcome:['Boas-vindas! Minha biblioteca é meio assombrada, mas os bugs são piores.','Bora desbloquear conhecimento? 💜'],
    study:['Você está estudando! Que bom! 💜','Um conceito de cada vez.'],
    focus:['Uma anotação curta ajuda a lembrar amanhã.','Explica o conceito com tuas próprias palavras.'],
    video:['Boa sessão! Anota os pontos importantes.'],
    lab:['Hora de experimentar!','O laboratório é seguro: testa e observa.'],
    correct:['Acertou! Dancinha da vitória! ♡','Boa! Mais um conceito entendido!'],
    wrong:['Tudo bem! Lê a explicação e tenta aprender com ela. 💜','Errar faz parte da jornada.'],
    exam:['Boa sorte! Lê com calma e confia no que estudou.'],
    passed:['Mais um portal concluído! Parabéns!'],
    labDone:['Prática concluída! +25 XP, merecido!'],
    retry:['Revisa o conteúdo e tenta novamente quando quiser.'],
    victory:['Chefão derrotado! A academia inteira comemora!'],
    teacher:['Divide o assunto em partes menores e experimenta cada uma.'],
    witch:['Que as runas do conhecimento estejam contigo!'],
    sleep:['Zzz... Nyx e o gatinho estão descansando.'],
    wake:['De volta à jornada? O gatinho e eu estamos contigo!'],
    outfit:['Look novo equipado! Gostou? 💜'],
    tap:['Hihi! Eu também gosto de companhia.','Meu gatinho se chama Byte. Ele caça bugs... em teoria.','Não esquece de fazer pausas quando precisar!'],
    cat:['Mrrp! Byte recebeu carinho. 🐈‍⬛','Byte ronrona: purr.exe executado com sucesso.'],
    star:['Uma estrelinha secreta apareceu! ✦ Tu encontrou um segredo da Nyx.'],
    combo:['Três acertos seguidos! Combo de conhecimento!'],
    perfect:['Cinco acertos seguidos! Dança arcana desbloqueada nesta tentativa!']
  };
  const style={
    welcome:[3,false],study:[0,true],focus:[0,false,'special'],video:[0,false,'special'],lab:[0,false,'special'],
    correct:[2,true],wrong:[1,false],exam:[2,false,'special'],passed:[2,true],labDone:[2,true],
    retry:[1,false],level:[2,true],victory:[2,true],teacher:[0,false,'special'],witch:[2,false,'special'],
    sleep:[1,false,'special'],wake:[3,false],outfit:[3,false],tap:[3,false],cat:[1,false,'special'],
    star:[2,true],combo:[2,true],perfect:[2,true]
  };
  let timer=0,kind='welcome',lastStudyMessage=0,studyTime=0,lastActivity=Date.now(),idleShown=false,streak=0,taps=0,lastTap=-Infinity;
  const cursors={};const rotating=(type,list)=>list[(cursors[type]=(cursors[type]??-1)+1)%list.length];
  const inExam=()=>page==='final'||(page==='module'&&tab==='quiz');
  function context(type){
    if(page==='module'&&!inExam()&&topics[current]){
      const [name,lesson,practice]=topics[current];
      if(['study','focus','teacher','video','lab'].includes(type))return name+' · '+(type==='lab'?practice:type==='focus'?practice:lesson);
    }
    return null;
  }
  function syncOutfit(){
    if(!allowed(selected))equip('classic');
    const o=activeOutfit();popup.dataset.outfit=o.id;popup.querySelector('.nyx-accessory').textContent=o.mark;
    look.style.backgroundPosition=(outfits.indexOf(o)*20)+'% 50%';
  }
  function hide(){clearTimeout(timer);popup.hidden=true;dance.removeAttribute('src');dance.hidden=true;pose.hidden=false;look.hidden=true}
  function refresh(){toggle.setAttribute('aria-pressed',String(enabled));toggle.setAttribute('aria-label',enabled?'Desativar mascote Nyx':'Ativar mascote Nyx');toggle.textContent=enabled?'♡':'♧';summon.disabled=!enabled}
  function art(){
    const [frame,animated,special]=style[kind];syncOutfit();
    const costume=activeOutfit().id!=='classic'&&!special;
    const play=animated&&!motion.matches&&!costume;
    pose.classList.toggle('nyx-special-pose',!!special);pose.style.backgroundPosition=(frame*100/(special?2:3))+'% 50%';
    pose.hidden=play||costume||kind==='cat';look.hidden=!costume&&kind!=='cat';dance.hidden=!play;
    if(kind==='cat'){look.hidden=false;look.style.backgroundPosition='100% 50%'}
    if(play){if(!dance.getAttribute('src'))dance.src=gifUrl}else dance.removeAttribute('src');
  }
  dance.addEventListener('error',()=>{dance.hidden=true;pose.hidden=false});
  function show(type,detail){
    if(!enabled||document.hidden||!style[type])return false;
    clearTimeout(timer);kind=type;popup.dataset.kind=type;
    const count=['combo','perfect'].includes(type)?Number(detail):0;
    comboLabel.hidden=!count;comboLabel.textContent=count?'×'+count:'';
    const message=type==='level'?'LEVEL UP! Nível '+detail+' conquistado! 💜':context(type)||rotating(type,phrases[type]);
    popup.hidden=false;msg.textContent=message;art();
    timer=setTimeout(hide,['level','victory','sleep','perfect','star'].includes(type)?6500:4500);
    return true;
  }
  function navigate(){hide();studyTime=0;lastActivity=Date.now();idleShown=false;syncOutfit();if(page==='module'){if(tab==='lesson'){lastStudyMessage=Date.now();show('study')}else if(tab==='lab')show('lab');else if(tab==='quiz')show('exam')}}
  function newQuiz(){streak=0}
  function answer(ok){
    if(page!=='module'||tab!=='quiz'||!quiz||quiz.final||quiz.finished)return;
    streak=ok?streak+1:0;
    show(!ok?'wrong':streak===5?'perfect':streak===3?'combo':'correct',streak);
  }
  function finish(ok,final,leveled){streak=0;show(!ok?'retry':final?'victory':leveled?'level':'passed',level())}
  function interact(){
    if(!enabled||document.hidden)return;
    if(inExam()){show('exam');return}
    const now=Date.now();if(now-lastTap<650)return;lastTap=now;
    if(++taps===7&&discover('star')){show('star');return}
    if(!popup.hidden&&kind==='sleep'){show('wake');return}
    show('tap');
  }
  toggle.addEventListener('click',()=>{enabled=!enabled;put(pref,enabled?'1':'0');refresh();if(!enabled)hide();else show(inExam()?'exam':'welcome')});
  summon.addEventListener('click',interact);face.addEventListener('click',interact);
  popup.querySelector('.mascot-close').addEventListener('click',()=>{hide();summon.focus()});
  motion.addEventListener?.('change',()=>{if(!popup.hidden)art()});
  document.addEventListener('visibilitychange',()=>{studyTime=0;lastActivity=Date.now();idleShown=false;if(document.hidden)hide()});
  function activity(e){const wasIdle=idleShown;idleShown=false;lastActivity=Date.now();if(wasIdle&&kind==='sleep'&&!popup.hidden&&!face.contains(e.target))hide()}
  for(const event of ['pointerdown','keydown','scroll'])document.addEventListener(event,activity,{passive:true,capture:true});
  document.addEventListener('click',e=>{if(e.target.closest('a.video'))show('video')});
  setInterval(()=>{if(!enabled||document.hidden||inExam()){studyTime=0;return}const idle=Date.now()-lastActivity;if(idle>=120000){studyTime=0;if(!idleShown&&popup.hidden){idleShown=true;show('sleep')}return}if(page!=='module'||tab!=='lesson'||idle>75000){studyTime=0;return}studyTime+=5;if(studyTime>=60&&Date.now()-lastStudyMessage>=90000&&popup.hidden){studyTime=0;lastStudyMessage=Date.now();show('focus')}},5000);
  function mountWardrobe(){
    syncOutfit();if(page!=='profile')return;
    let panel=document.getElementById('nyx-wardrobe');if(!panel){panel=document.createElement('section');panel.id='nyx-wardrobe';panel.className='panel';const target=document.querySelector('#view .metrics');if(target)target.after(panel);else document.querySelector('#view').append(panel)}
    const equipped=activeOutfit(),catUnlocked=labs()>0;
    panel.innerHTML='<div class="kicker">COMPANHEIRA DA JORNADA · ALFA 1.3</div><h2>✦ Coleção da Nyx</h2><p>Trajes cosméticos com ilustrações próprias. Não alteram XP nem respostas.</p><div class="nyx-wardrobe-grid">'+outfits.map((o,i)=>{const unlocked=allowed(o.id),chosen=equipped.id===o.id;return '<button type="button" class="nyx-outfit-card" data-nyx-outfit="'+o.id+'" data-outfit="'+o.id+'" aria-pressed="'+chosen+'" '+(!unlocked?'disabled':'')+'><span class="nyx-card-art" style="background-position:'+(i*20)+'% 50%"><span class="nyx-card-mark">'+o.mark+'</span></span><strong>'+o.name+'</strong><span>'+o.desc+'</span><span>'+ (chosen?'Equipado':unlocked?'Disponível':'Nível '+o.lvl+' · bloqueado')+'</span></button>'}).join('')+'</div><h3>Expressões</h3><div class="labcontrols"><button type="button" data-nyx-preview="teacher">Professora</button><button type="button" data-nyx-preview="witch">Bruxinha</button><button type="button" data-nyx-preview="sleep">Descanso</button><button type="button" data-nyx-preview="correct">Dancinha</button></div><div class="nyx-bestiary"><div class="kicker">BESTIÁRIO · COMPANHEIROS 01</div><h3>Byte, o gatinho da biblioteca</h3><div class="nyx-pet-row"><span class="nyx-pet-art '+(catUnlocked?'':'locked')+'" aria-hidden="true"></span><div><p>'+(catUnlocked?'Um familiar preto que adora dormir perto de livros e teclados.':'Conclui o primeiro laboratório para conhecer Byte.')+'</p><button type="button" data-nyx-pet="byte" '+(!catUnlocked?'disabled':'')+'>Fazer carinho 🐾</button></div></div><p class="labnote">Descobertas: '+(secrets.has('star')?'✦ Estrela secreta':'◇ Segredo oculto')+' · '+(catUnlocked&&secrets.has('cat')?'♡ Amigo de Byte':'◇ Amizade por descobrir')+'</p></div><p class="labnote" id="nyx-wardrobe-note" role="status"></p>';
  }
  document.addEventListener('click',e=>{
    if(page!=='profile')return;
    const option=e.target.closest('[data-nyx-outfit]');
    if(option&&!option.disabled&&equip(option.dataset.nyxOutfit)){mountWardrobe();document.querySelector('[data-nyx-outfit="'+selected+'"]')?.focus();show('outfit');document.getElementById('nyx-wardrobe-note').textContent='Visual equipado.';return}
    const preview=e.target.closest('[data-nyx-preview]');
    if(preview){if(!enabled){document.getElementById('nyx-wardrobe-note').textContent='Ativa a mascote no cabeçalho para experimentar.';return}show(preview.dataset.nyxPreview);return}
    const pet=e.target.closest('[data-nyx-pet]');
    if(pet&&!pet.disabled&&labs()>0){discover('cat');mountWardrobe();document.querySelector('[data-nyx-pet]')?.focus();show('cat');document.getElementById('nyx-wardrobe-note').textContent='Byte recebeu carinho! Nenhum XP foi alterado.';}
  });
  window.academyMascot={show,navigate,mountWardrobe,newQuiz,answer,finish};
  refresh();mountWardrobe();
  let seen=false;try{seen=sessionStorage.getItem('drakomanico-mascot-welcome')==='1'}catch{}
  if(!seen&&enabled)setTimeout(()=>{if(page==='home'&&enabled&&!document.hidden&&popup.hidden){show('welcome');try{sessionStorage.setItem('drakomanico-mascot-welcome','1')}catch{}}},900);
})();
