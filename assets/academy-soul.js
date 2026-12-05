/* Academia 1.4: missões práticas e conforto visual */
(() => {
  'use strict';
  const key='drakomanico-soul-settings-v1';
  let prefs={motion:true,auto:true,sound:false,volume:25};
  try{const v=JSON.parse(localStorage.getItem(key)||'null');if(v){for(const k of ['motion','auto','sound'])if(typeof v[k]==='boolean')prefs[k]=v[k];if(Number.isFinite(v.volume))prefs.volume=Math.max(0,Math.min(100,Math.round(v.volume)))}}catch{}
  let audio=null,active=null,feedback='',lastSound=0;
  function apply(){document.documentElement.dataset.nyxMotion=prefs.motion?'on':'off';window.academyMascot?.refreshMotion()}
  function set(k,value){if(!Object.hasOwn(prefs,k))return;if(k==='volume'){if(!Number.isFinite(Number(value)))return;prefs.volume=Math.max(0,Math.min(100,Math.round(Number(value))))}else if(typeof value==='boolean')prefs[k]=value;else return;try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}apply()}
  function unlockAudio(){if(!prefs.sound)return;const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{audio??=new A();if(audio.state==='suspended')audio.resume().catch(()=>{})}catch{}}
  function sound(type){if(!prefs.sound||prefs.volume===0||!audio||audio.state!=='running'||Date.now()-lastSound<150)return;lastSound=Date.now();try{const notes=['level','victory','mission','perfect'].includes(type)?[523.25,659.25,783.99]:[523.25,659.25];const t=audio.currentTime;notes.forEach((hz,i)=>{const o=audio.createOscillator(),g=audio.createGain();o.type='sine';o.frequency.value=hz;const start=t+i*.085;g.gain.setValueAtTime(.001,start);g.gain.linearRampToValueAtTime(Math.max(.001,prefs.volume/100*.075),start+.02);g.gain.exponentialRampToValueAtTime(.001,start+.14);o.connect(g);g.connect(audio.destination);o.start(start);o.stop(start+.15)})}catch{}}
  document.addEventListener('pointerdown',unlockAudio,{passive:true});document.addEventListener('keydown',unlockAudio);
  const missions=[
    {id:'brief',title:'01 · O chamado do cliente',desc:'Um cliente relata que o formulário de login falha. Organiza a demanda.',steps:[
      ['Qual deve ser a primeira ação?',['Investigar relato, contexto e impacto','Publicar uma correção imediatamente','Fechar a tarefa sem investigar'],0,'Primeiro entende o problema e define o resultado esperado.'],
      ['Como registrar a demanda?',['Só escrever “corrigir login”','Card com reprodução, impacto e critérios de aceite','Enviar senha do cliente no card'],1,'Uma tarefa clara permite desenvolvimento e revisão; nunca registra credenciais.'],
      ['Qual fluxo faz sentido?',['Concluído antes de testar','Produção antes da revisão','A fazer → Em andamento → Revisão → Concluído'],2,'O fluxo evidencia o trabalho e permite revisão antes de concluir.']]},
    {id:'git',title:'02 · A forja das versões',desc:'A tarefa foi aprovada. Prepara uma mudança segura em equipe.',steps:[
      ['Onde começar a alteração?',['Branch dedicada a partir da base atualizada','Editar produção diretamente','Apagar a branch principal'],0,'Uma branch isola o trabalho e facilita revisão.'],
      ['O que incluir no commit?',['Arquivos secretos e senhas','Mudanças relacionadas e mensagem descritiva','Toda a pasta do computador'],1,'Commits focados são mais fáceis de revisar e reverter.'],
      ['Antes de integrar a mudança?',['Ignorar conflitos','Forçar push na main','Abrir PR, revisar diff e executar testes'],2,'Pull request e testes ajudam a proteger a versão compartilhada.']]},
    {id:'api',title:'03 · Mensageiros do backend',desc:'O front envia login e a API retorna HTTP 400.',steps:[
      ['Qual evidência verificar?',['Cor do botão','Payload, contrato da API e resposta','Alterar aleatoriamente o DNS'],1,'HTTP 400 indica uma solicitação inválida; verifica campos e validações.'],
      ['Onde validar autorização?',['Somente no CSS','Somente esconder o botão','Também no servidor'],2,'O backend precisa verificar permissões independentemente do front.'],
      ['Como evitar dados sensíveis nos logs?',['Registrar identificadores e erros sem senhas','Registrar todas as senhas','Desativar toda observabilidade'],0,'Logs úteis não devem expor segredos.']]},
    {id:'qa',title:'04 · Sentinelas da qualidade',desc:'A correção está pronta para homologação.',steps:[
      ['Qual teste executar?',['Somente o caminho feliz','Casos válidos, inválidos e regressão','Nenhum, pois compila'],1,'Testes cobrem comportamento esperado e falhas.'],
      ['Onde testar antes da publicação?',['Homologação com dados adequados','Banco real de clientes sem autorização','Diretamente na produção'],0,'Homologação reduz risco ao testar uma versão candidata.'],
      ['O que fazer se o teste falhar?',['Aprovar mesmo assim','Ocultar a evidência','Registrar, corrigir e testar novamente'],2,'Uma falha deve ser investigada antes da entrega.']]},
    {id:'deploy',title:'05 · Fortaleza da entrega',desc:'A homologação foi aprovada e a equipe vai publicar.',steps:[
      ['Antes do deploy?',['Preparar versão, aprovação e rollback','Excluir os backups','Pular toda verificação'],0,'Entrega exige rastreabilidade, validação e plano de recuperação.'],
      ['Após publicar?',['Declarar vitória sem verificar','Monitorar logs, métricas e executar smoke test','Desligar monitoramento'],1,'Verifica se o serviço está saudável e a mudança funciona.'],
      ['Uma falha crítica surgiu. Qual ação?',['Ignorar usuários','Adicionar mudanças aleatórias','Aplicar rollback conforme plano e investigar'],2,'Restaurar a estabilidade e investigar reduz impacto.']]},
    {id:'agents',title:'06 · Pacto com os agentes',desc:'Um agente de IA ajuda a documentar e revisar a entrega.',steps:[
      ['Qual instrução enviar?',['“Faz tudo”','Contexto, escopo, limites e critérios de aceite','Pedir credenciais reais'],1,'Uma boa tarefa para IA tem objetivos verificáveis e limites.'],
      ['Como avaliar a resposta?',['Revisar código, diff, testes e riscos','Confiar só na confiança da resposta','Aceitar sem ler'],0,'O desenvolvedor mantém responsabilidade pela revisão.'],
      ['Como fechar a missão?',['Apagar histórico','Publicar dados pessoais','Registrar o resultado, testes e pendências'],2,'Documentar deixa a entrega compreensível e reproduzível.']]}
  ];
  function sanitize(raw){const out={};if(!raw||typeof raw!=='object')return out;for(const m of missions){const n=raw[m.id];if(Number.isInteger(n)&&n>=0&&n<=m.steps.length){out[m.id]=n;if(n<m.steps.length)break}else break}return out}
  function progress(){return sanitize(state.mission14)}
  const done=()=>missions.filter(m=>progress()[m.id]===m.steps.length).length;
  function unlocked(i){return i===0||progress()[missions[i-1].id]===missions[i-1].steps.length}
  function choose(id,index){const i=missions.findIndex(m=>m.id===id);if(page!=='missions'||i<0||!unlocked(i)||active!==id||!Number.isInteger(index))return false;const m=missions[i],p=progress(),step=p[id]||0;if(step>=m.steps.length)return false;const s=m.steps[step];if(index<0||index>=s[1].length)return false;if(index!==s[2]){feedback='Tenta novamente. '+s[3];renderMissions();return false}p[id]=step+1;state.mission14=p;save();feedback='✓ '+s[3];if(p[id]===m.steps.length)window.academyMascot?.show('mission');renderMissions();return true}
  function renderMissions(){
    const p=progress(),m=missions.find(x=>x.id===active),i=missions.indexOf(m),step=m?(p[m.id]||0):0;
    if(!m||!unlocked(i)){active=null;feedback=''}
    view.innerHTML='<div class="pagehead"><div class="kicker">TRILHA 02 · GUILDA DE DESENVOLVIMENTO</div><h1>⚔ Missões práticas</h1><button type="button" data-go="company">← Empresa virtual</button><p>Simula uma entrega de software em seis missões guiadas. São exercícios de decisão, não execução em sistemas reais. O XP original não muda.</p></div><section class="panel"><h2>'+done()+'/6 missões concluídas</h2><div class="bar"><i style="width:'+(done()/6*100)+'%"></i></div><p class="soul-progress">Cada missão contém três decisões com feedback. O progresso é salvo e exportado junto da jornada.</p></section>'+
      (active?'<section class="panel"><button type="button" data-soul-back>← Todas as missões</button><h2>'+m.title+'</h2><p>'+m.desc+'</p>'+ (feedback?'<div class="soul-feedback" role="status">'+feedback+'</div>':'')+(step>=m.steps.length?'<h3>✓ Missão concluída</h3><button type="button" class="primary" data-soul-back>Voltar à guilda</button>':'<div class="kicker">DECISÃO '+(step+1)+' / '+m.steps.length+'</div><h3>'+m.steps[step][0]+'</h3><div class="soul-choices">'+m.steps[step][1].map((v,n)=>'<button type="button" data-soul-choice="'+n+'">'+v+'</button>').join('')+'</div>')+'</section>':'<div class="soul-mission-list">'+missions.map((m,i)=>'<section class="panel soul-mission-card"><div class="kicker">'+(p[m.id]===m.steps.length?'✓ CONCLUÍDA':unlocked(i)?'DISPONÍVEL':'🔒 BLOQUEADA')+'</div><h3>'+m.title+'</h3><p>'+m.desc+'</p><span class="soul-progress">'+(p[m.id]||0)+'/3 decisões</span><button type="button" data-soul-mission="'+m.id+'" '+(!unlocked(i)?'disabled':'')+'>'+ (p[m.id]===m.steps.length?'Ver resultado':'Iniciar / continuar')+'</button></section>').join('')+'</div>');
  }
  function mount(){
    if(page==='home'){active=null;feedback=''}
    if(page!=='profile')return;
    let panel=document.getElementById('soul-settings');if(!panel){panel=document.createElement('section');panel.id='soul-settings';panel.className='panel';view.append(panel)}
    panel.innerHTML='<div class="kicker">CONFORTO VISUAL E SONORO</div><h2>Configurações da academia</h2><div class="nyx-settings"><label class="nyx-setting"><span>Movimento decorativo e GIFs da Nyx</span><input type="checkbox" data-soul-setting="motion" '+(prefs.motion?'checked':'')+'></label><label class="nyx-setting"><span>Mensagens automáticas da mascote</span><input type="checkbox" data-soul-setting="auto" '+(prefs.auto?'checked':'')+'></label><label class="nyx-setting"><span>Sons de conquista (desligados por padrão)</span><input type="checkbox" data-soul-setting="sound" '+(prefs.sound?'checked':'')+'></label><label class="nyx-setting"><span>Volume <output id="soul-volume">'+prefs.volume+'%</output></span><input type="range" min="0" max="100" step="5" value="'+prefs.volume+'" data-soul-setting="volume"></label><button type="button" data-soul-sound>Testar som</button></div><p class="labnote">As configurações são locais. A preferência de movimento reduzido do sistema é respeitada; a animação didática de CSS continua disponível.</p><button type="button" data-go="missions">Missões práticas · '+done()+'/6</button>';
  }
  document.addEventListener('click',e=>{
    const b=e.target.closest('button');if(!b||b.disabled)return;
    if(b.hasAttribute('data-soul-sound')){if(!prefs.sound){toast('Ativa os sons de conquista primeiro.');return}unlockAudio();if(audio&&audio.state!=='running')audio.resume().then(()=>sound('mission')).catch(()=>{});else sound('mission');return}
    if(page!=='missions')return;
    if(b.hasAttribute('data-soul-back')){active=null;feedback='';renderMissions();return}
    if(b.dataset.soulMission){const i=missions.findIndex(m=>m.id===b.dataset.soulMission);if(i>=0&&unlocked(i)){active=b.dataset.soulMission;feedback='';renderMissions()}return}
    if(b.dataset.soulChoice!==undefined)choose(active,Number(b.dataset.soulChoice));
  });
  document.addEventListener('change',e=>{const k=e.target.dataset.soulSetting;if(!k||!Object.hasOwn(prefs,k))return;set(k,k==='volume'?e.target.value:e.target.checked);if(k==='sound'&&prefs.sound)unlockAudio()});
  document.addEventListener('input',e=>{if(e.target.dataset.soulSetting==='volume'){set('volume',e.target.value);const o=document.getElementById('soul-volume');if(o)o.textContent=prefs.volume+'%'}});
  window.academySoul={settings:()=>({...prefs}),sanitize,renderMissions,mount,sound,choose,done};
  apply();mount();
})();
