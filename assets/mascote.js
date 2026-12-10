/* Nyx 2.0 | mentoria da ascensão */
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
  try{const a=JSON.parse(get(secretKey,'[]'));if(Array.isArray(a))secrets=new Set(a.filter(x=>['star','cat','bat','dragon'].includes(x)))}catch{}
  const allowed=(id,lvl=level())=>outfits.some(o=>o.id===id&&lvl>=o.lvl);
  const activeOutfit=()=>outfits.find(o=>o.id===selected&&allowed(o.id))||outfits[0];
  function equip(id){if(!allowed(id))return false;selected=id;put(wardrobeKey,id);return true}
  function discover(id){if(secrets.has(id))return false;secrets.add(id);put(secretKey,JSON.stringify([...secrets]));return true}
  const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
  const pets=[{id:'byte',name:'Byte',frame:5,secret:'cat',need:()=>labs()>0,desc:'Gatinho que caça bugs em teoria.',lock:'Conclui 1 laboratório.'},{id:'lumen',name:'Lumen',frame:6,secret:'bat',need:()=>passed()>=3,desc:'Morceguinha que patrulha os portais.',lock:'Aprova 3 módulos.'},{id:'ember',name:'Ember',frame:7,secret:'dragon',need:()=>state.final>=70,desc:'Dragão de runas que guarda os deploys.',lock:'Aprova o desafio final.'}];
  let petFrame=5,artEpoch=0;const still=()=>motion.matches||window.academySoul?.settings().motion===false;
  const toggle=document.createElement('button'),summon=document.createElement('button');
  toggle.id='mascot-toggle';toggle.type='button';summon.id='nyx-summon';summon.type='button';summon.textContent='Nyx';summon.title='Conversar com Nyx';host.append(summon,toggle);
  const popup=document.createElement('aside');popup.id='mascot-popup';popup.hidden=true;popup.setAttribute('aria-label','Nyx, mascote da academia');
  popup.innerHTML='<button type="button" class="mascot-face" aria-label="Interagir com Nyx"><span class="mascot-pose"></span><img class="mascot-dance" alt="" hidden><span class="nyx-look" hidden></span><span class="nyx-accessory" aria-hidden="true"></span><span class="nyx-zzz" aria-hidden="true">zZz</span></button><div class="mascot-copy"><strong>NYX ✦ <span class="nyx-combo" hidden></span></strong><div class="mascot-message" role="status" aria-live="polite" aria-atomic="true"></div></div><button type="button" class="mascot-close" aria-label="Fechar mensagem da mascote">×</button>';
  document.body.append(popup);
  const face=popup.querySelector('.mascot-face'),pose=popup.querySelector('.mascot-pose'),dance=popup.querySelector('.mascot-dance'),look=popup.querySelector('.nyx-look'),msg=popup.querySelector('.mascot-message'),comboLabel=popup.querySelector('.nyx-combo');
  const gifUrl=new URL('mascote-gotica.gif',document.currentScript.src).href;
  const phrases={
    ascension:['Cada habilidade conquistada é uma ferramenta nova. Escolhe teu próximo objetivo! 💜','Um portfólio vale mais quando explica decisões e mostra evidências.'],
    portal:['Novo portal! Escolhe uma missão e avança no teu ritmo.','A academia está aberta para explorar. 💜'],
    guide:['No grimório, procura um conceito ou salva um favorito.','A biblioteca fica aberta mesmo sem concluir os módulos.'],
    studio:['No estúdio, experimenta primeiro e compara os resultados.','Uma pequena prática vale mais que um teste inventado.'],
    council:['Escolhe agentes pelo trabalho, não apenas pela velocidade.','Revisa as evidências antes de aceitar uma entrega.'],
    office:['Na empresa virtual, homologação vem antes de produção.','Um rollback bem planejado também faz parte do trabalho.'],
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
    bat:['Lumen bate as asinhas! A biblioteca ganhou uma patrulheira.'],dragon:['Ember cospe uma estrelinha arcana! 🐉'],mission:['Missão concluída! Essa experiência é da vida real, não só da prova.'],
    star:['Uma estrelinha secreta apareceu! ✦ Tu encontrou um segredo da Nyx.'],
    combo:['Três acertos seguidos! Combo de conhecimento!'],
    perfect:['Cinco acertos seguidos! Dança arcana desbloqueada nesta tentativa!']
  };
  const style={
    ascension:[0,false,'special'],portal:[3,false],guide:[0,false,'special'],studio:[0,false,'special'],council:[2,false,'special'],office:[0,false,'special'],welcome:[3,false],study:[0,true],focus:[0,false,'special'],video:[0,false,'special'],lab:[0,false,'special'],
    correct:[2,true],wrong:[1,false],exam:[2,false,'special'],passed:[2,true],labDone:[2,true],
    retry:[1,false],level:[2,true],victory:[2,true],teacher:[0,false,'special'],witch:[2,false,'special'],
    sleep:[1,false,'special'],wake:[3,false],outfit:[3,false],tap:[3,false],cat:[1,false,'special'],
    star:[2,true],combo:[2,true],perfect:[2,true],bat:[1,false,'special'],dragon:[1,false,'special'],mission:[2,true]
  };
  let timer=0,kind='welcome',lastStudyMessage=0,studyTime=0,lastActivity=Date.now(),idleShown=false,streak=0,taps=0,lastTap=-Infinity;
  const cursors={};const rotating=(type,list)=>list[(cursors[type]=(cursors[type]??-1)+1)%list.length];
  const inExam=()=>page==='final'||(page==='module'&&tab==='quiz')||(page==='exams'&&window.academyExams?.inExam())||(page==='innovation'&&window.academyInnovation?.inExam());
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
    look.style.backgroundPosition=(outfits.indexOf(o)*100/7)+'% 50%';
  }
  function hide(){artEpoch++;clearTimeout(timer);popup.hidden=true;dance.removeAttribute('src');dance.hidden=true;pose.hidden=false;look.hidden=true}
  function refresh(){toggle.setAttribute('aria-pressed',String(enabled));toggle.setAttribute('aria-label',enabled?'Desativar mascote Nyx':'Ativar mascote Nyx');toggle.textContent=enabled?'♡':'♧';summon.disabled=!enabled}
  function art(){
    const [frame,animated,special]=style[kind];syncOutfit();
    const epoch=++artEpoch,pet=['cat','bat','dragon'].includes(kind);
    const costume=!special||pet,play=animated&&!still()&&!pet;
    pose.classList.toggle('nyx-special-pose',!!special);pose.style.backgroundPosition=(frame*100/(special?2:3))+'% 50%';
    pose.hidden=costume;look.hidden=!costume;dance.hidden=true;dance.removeAttribute('src');
    if(pet)look.style.backgroundPosition=(petFrame*100/7)+'% 50%';
    if(play){
      const i=outfits.indexOf(activeOutfit());
      if(window.nyxMotion)window.nyxMotion.get(i).then(url=>{if(epoch!==artEpoch||popup.hidden||still())return;if(!url&&i!==0)return;dance.src=url||gifUrl;dance.hidden=false;look.hidden=true;pose.hidden=true}).catch(()=>{});
      else if(i===0){dance.src=gifUrl;dance.hidden=false;look.hidden=true;pose.hidden=true}
    }
  }
  dance.addEventListener('error',()=>{dance.hidden=true;look.hidden=false;pose.hidden=true});
  function show(type,detail){
    if(!enabled||document.hidden||!style[type])return false;
    clearTimeout(timer);kind=type;popup.dataset.kind=type;
    const count=['combo','perfect'].includes(type)?Number(detail):0;
    comboLabel.hidden=!count;comboLabel.textContent=count?'×'+count:'';
    const message=type==='level'?'LEVEL UP! Nível '+detail+' conquistado! 💜':context(type)||rotating(type,phrases[type]);
    popup.hidden=false;msg.textContent=message;art();if(['correct','combo','perfect','level','victory','mission'].includes(type))window.academySoul?.sound(type);
    timer=setTimeout(hide,['level','victory','sleep','perfect','star'].includes(type)?6500:4500);
    return true;
  }
  const pageGreetings={fundamentals:'portal',company:'office',office:'office',missions:'office',games:'portal',studio:'studio',agents:'council',grimoire:'guide',ascension:'ascension'};
  let lastGreeting='',lastGreetingAt=0;
  function navigate(){hide();studyTime=0;lastActivity=Date.now();idleShown=false;syncOutfit();if(window.academySoul?.settings().auto===false)return;if(page==='module'){if(tab==='lesson'){lastStudyMessage=Date.now();show('study')}else if(tab==='lab')show('lab');else if(tab==='quiz')show('exam')}else if(pageGreetings[page]){const now=Date.now();if(lastGreeting!==page||now-lastGreetingAt>30000){lastGreeting=page;lastGreetingAt=now;show(pageGreetings[page])}}}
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
    show(pageGreetings[page]&&taps%2===0?pageGreetings[page]:'tap');
  }
  toggle.addEventListener('click',()=>{enabled=!enabled;put(pref,enabled?'1':'0');refresh();if(!enabled)hide();else show(inExam()?'exam':'welcome')});
  summon.addEventListener('click',interact);face.addEventListener('click',interact);
  popup.querySelector('.mascot-close').addEventListener('click',()=>{hide();summon.focus()});
  motion.addEventListener?.('change',()=>{if(!popup.hidden)art()});
  document.addEventListener('visibilitychange',()=>{studyTime=0;lastActivity=Date.now();idleShown=false;if(document.hidden)hide()});
  function activity(e){const wasIdle=idleShown;idleShown=false;lastActivity=Date.now();if(wasIdle&&kind==='sleep'&&!popup.hidden&&!face.contains(e.target)&&!summon.contains(e.target))hide()}
  for(const event of ['pointerdown','keydown','scroll'])document.addEventListener(event,activity,{passive:true,capture:true});
  document.addEventListener('click',e=>{if(e.target.closest('a.video'))show('video')});
  setInterval(()=>{if(!enabled||document.hidden||inExam()||window.academySoul?.settings().auto===false){studyTime=0;return}const idle=Date.now()-lastActivity;if(idle>=120000){studyTime=0;if(!idleShown&&popup.hidden){idleShown=true;show('sleep')}return}if(page!=='module'||tab!=='lesson'||idle>75000){studyTime=0;return}studyTime+=5;if(studyTime>=60&&Date.now()-lastStudyMessage>=90000&&popup.hidden){studyTime=0;lastStudyMessage=Date.now();show('focus')}},5000);
  function mountWardrobe(){
    syncOutfit();if(page!=='profile')return;
    let panel=document.getElementById('nyx-wardrobe');if(!panel){panel=document.createElement('section');panel.id='nyx-wardrobe';panel.className='panel';const target=document.querySelector('#view .metrics');if(target)target.after(panel);else document.querySelector('#view').append(panel)}
    const equipped=activeOutfit();
    panel.innerHTML='<div class="kicker">COMPANHEIRA DA JORNADA · ALFA 1.9</div><h2>✦ Coleção da Nyx</h2><p>Trajes cosméticos com ilustrações próprias. Não alteram XP nem respostas.</p><div class="nyx-wardrobe-grid">'+outfits.map((o,i)=>{const unlocked=allowed(o.id),chosen=equipped.id===o.id;return '<button type="button" class="nyx-outfit-card" data-nyx-outfit="'+o.id+'" data-outfit="'+o.id+'" aria-pressed="'+chosen+'" '+(!unlocked?'disabled':'')+'><span class="nyx-card-art" style="background-position:'+(i*100/7)+'% 50%"><span class="nyx-card-mark">'+o.mark+'</span></span><strong>'+o.name+'</strong><span>'+o.desc+'</span><span>'+ (chosen?'Equipado':unlocked?'Disponível':'Nível '+o.lvl+' · bloqueado')+'</span></button>'}).join('')+'</div><h3>Expressões</h3><div class="labcontrols"><button type="button" data-nyx-preview="teacher">Professora</button><button type="button" data-nyx-preview="witch">Bruxinha</button><button type="button" data-nyx-preview="sleep">Descanso</button><button type="button" data-nyx-preview="correct">Dancinha</button></div><div class="nyx-bestiary"><div class="kicker">BESTIÁRIO · 03 FAMILIARES</div><h3>Companheiros da academia</h3><div class="nyx-pets-grid">'+pets.map(p=>'<article class="nyx-pet-card"><span class="nyx-pet-art '+(p.need()?'':'locked')+'" style="background-position:'+(p.frame*100/7)+'% 50%" aria-hidden="true"></span><div><strong>'+p.name+'</strong><p>'+ (p.need()?p.desc:p.lock)+'</p><button type="button" data-nyx-pet="'+p.id+'" '+(!p.need()?'disabled':'')+'>'+ (secrets.has(p.secret)&&p.need()?'Carinho ♡':'Conhecer 🐾')+'</button></div></article>').join('')+'</div><p class="labnote">Descobertas: '+(secrets.has('star')?'✦ Estrela secreta':'◇ Segredo oculto')+' · '+pets.filter(p=>p.need()&&secrets.has(p.secret)).length+'/3 amizades</p></div><p class="labnote" id="nyx-wardrobe-note" role="status"></p>';
  }
  document.addEventListener('click',e=>{
    if(page!=='profile')return;
    const option=e.target.closest('[data-nyx-outfit]');
    if(option&&!option.disabled&&equip(option.dataset.nyxOutfit)){mountWardrobe();document.querySelector('[data-nyx-outfit="'+selected+'"]')?.focus();show('outfit');document.getElementById('nyx-wardrobe-note').textContent='Visual equipado.';return}
    const preview=e.target.closest('[data-nyx-preview]');
    if(preview){if(!enabled){document.getElementById('nyx-wardrobe-note').textContent='Ativa a mascote no cabeçalho para experimentar.';return}show(preview.dataset.nyxPreview);return}
    const pet=e.target.closest('[data-nyx-pet]');
    if(pet&&!pet.disabled){const p=pets.find(p=>p.id===pet.dataset.nyxPet);if(!p||!p.need())return;discover(p.secret);petFrame=p.frame;mountWardrobe();document.querySelector('[data-nyx-pet="'+p.id+'"]')?.focus();show(p.secret);document.getElementById('nyx-wardrobe-note').textContent=p.name+' recebeu carinho! Nenhum XP foi alterado.';}
  });
  window.academyMascot={show,navigate,mountWardrobe,newQuiz,answer,finish,refreshMotion(){if(!popup.hidden)art()}};
  refresh();mountWardrobe();
  let seen=false;try{seen=sessionStorage.getItem('drakomanico-mascot-welcome')==='1'}catch{}
  if(!seen&&enabled)setTimeout(()=>{if(page==='home'&&enabled&&!document.hidden&&popup.hidden&&window.academySoul?.settings().auto!==false){show('welcome');try{sessionStorage.setItem('drakomanico-mascot-welcome','1')}catch{}}},900);
})();
