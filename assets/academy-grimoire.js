/* Alfa 1.8: biblioteca de consulta local; nenhum agente ou comando é executado. */
(()=>{
'use strict';
const D=window.grimoireData;
const types={all:'Tudo',tech:'Tecnologias',terms:'Glossário',templates:'Prompts e skills',guides:'Diagnóstico',resources:'Materiais',academy:'Aulas e laboratórios',favorites:'Favoritos',compare:'Comparador'};
const E=v=>esc(String(v)), norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const rows=[];
for(const [id,name,cat,desc,example,when,url] of D.tech)rows.push({id:'tech-'+id,type:'tech',name,cat,desc,example,when,url});
for(const [id,name,cat,desc,example,rel] of D.terms)rows.push({id:'term-'+id,type:'terms',name,cat,desc,example,rel:rel?'tech-'+rel:''});
for(const [id,name,cat,body] of D.templates)rows.push({id,type:'templates',name,cat,desc:body.split('\n')[0],body});
for(const [id,name,cat,desc,example,rel] of D.guides)rows.push({id,type:'guides',name,cat,desc,example,rel});
for(const [id,name,cat,desc,url] of D.resources)rows.push({id,type:'resources',name,cat,desc,url});
const fundamentalAliases=['lógica algoritmo entrada saída','trello kanban scrum gestão projetos','git github bash branch commit','dev hml prod ambientes homologação','api http json rest','front end html css js animação','back end banco sql servidor','deploy docker ci cd dns','testes debug logs segurança lgpd','ia codex agentes prompt'];
modules.forEach((m,i)=>rows.push({id:'fund-'+i,type:'academy',name:m.name||m.short,cat:'Fundamentos',desc:m.short+' · '+fundamentalAliases[i],route:'module',index:i}));
const gameLessons=[['design','Do conceito ao protótipo','game design escopo vertical slice'],['roles','ChatGPT, Codex e o diretor','orquestração agentes'],['architecture','Arquitetura do jogo','game loop hitbox estados'],['prompts','Prompts, blocos e critérios','escopo delegação'],['skills','Criação de skills','SKILL.md AGENTS.md'],['optimize','Otimização de skills e contexto','tokens redundância'],['hygiene','Higiene local e arquivos duplicados','hash backups auditoria'],['art','Arte, sprites, GIFs e consistência','pivô frames spritesheet'],['tests','Laboratórios, testes e performance','fps regressão blur'],['checkpoint','Git, checkpoints e troca de chat','handoff commit branch']];
for(const [id,name,desc] of gameLessons)rows.push({id:'game-'+id,type:'academy',name,cat:'Game Dev + IA',desc,route:'games',lesson:id});
for(const [id,name,desc,route,tab] of [
['missions','Guilda de desenvolvimento','requisitos git api qa deploy ia missões','missions',''],
['office','Empresa virtual / sala de operações','kanban dev hml prod rollback','office',''],
['boss','Boss final de fundamentos','prova certificado','final',''],
['arena','Arena de protótipos','combate hitbox defesa','studio','arena'],
['skill','Forja de skills','editor SKILL.md','studio','skill'],
['prompt','Arquiteto de prompts','escopo critérios aceite','studio','prompt'],
['files','Arquivo dos checkpoints','auditoria duplicatas hashes','studio','files'],
['sprites','Ateliê de sprites','spritesheet fps pivô JSON','studio','sprites'],
['perf','Laboratório de otimização','frame time partículas cache','studio','perf'],
['dispatch','Mesa de delegação','agentes tarefas dependências','agents','dispatch'],
['library','Biblioteca de skills','modelos reutilizáveis','agents','library'],
['context','Orçamento de contexto','tokens segredos redundância','agents','context'],
['review','Tribunal de revisão','aceite testes regressão','agents','review'],
['handoff','Portal de continuidade','troca de chat documentação','agents','handoff'],
['campaign','Operação Eclipse','minijogo campanha agentes','agents','campaign']])rows.push({id:'lab-'+id,type:'academy',name,cat:route==='studio'?'Estúdio':route==='agents'?'Central de agentes':'Academia',desc,route,tab});
const byId=new Map(rows.map(r=>[r.id,r]));
const hay=new Map(rows.map(r=>[r.id,norm([r.name,r.cat,r.desc,r.example,r.when,r.body,r.id].join(' '))]));
function sanitize(raw){return {favorites:rows.filter(r=>Array.isArray(raw?.favorites)&&raw.favorites.includes(r.id)).map(r=>r.id)}}
const P=()=>sanitize(state.grimoire18);
let filter='all',query='',selected='',left='canvas',right='godot',compareGroup='Game Dev',note='',demo={status:'200',method:'GET',fps:60,cols:4,lines:2,width:384,height:192,speed:120,ms:16};
function search(q='',type='all',favs=P().favorites){
 const tokens=norm(q).split(/\s+/).filter(Boolean);
 return rows.filter(r=>(type==='all'||(type==='favorites'?favs.includes(r.id):r.type===type))&&tokens.every(t=>hay.get(r.id).includes(t)));
}
function toggle(id){if(!byId.has(id))return false;const p=P();p.favorites=p.favorites.includes(id)?p.favorites.filter(x=>x!==id):[...p.favorites,id];state.grimoire18=sanitize(p);save();return true}
function statusDemo(code,method){const x={'200':['OK','Operação concluída.'],'201':['Created','Recurso criado.'],'400':['Bad Request','Verifique payload e validações.'],'401':['Unauthorized','Autenticação válida necessária.'],'403':['Forbidden','Verifique permissões.'],'404':['Not Found','Verifique rota ou recurso.'],'409':['Conflict','Verifique conflito de estado.'],'500':['Internal Server Error','Investigue o servidor e logs autorizados.']}[code];return x?method+' /api/ranking → '+code+' '+x[0]+'\n'+x[1]:''}
function frameTime(fps){return Number.isFinite(fps)&&fps>0?1000/fps:null}
function grid(w,h,c,r){if(![w,h,c,r].every(Number.isInteger)||Math.min(w,h,c,r)<1||c>w||r>h)return null;return {frames:c*r,width:w/c,height:h/r,exact:w%c===0&&h%r===0}}
function travel(speed,ms){return Number.isFinite(speed)&&Number.isFinite(ms)&&speed>=0&&ms>=0?speed*ms/1000:null}
function demoUI(id){
 if(id==='term-status'||id==='tech-http')return '<div class="grim-demo"><h3>Resposta HTTP simulada</h3><label>Método <select data-grim-demo="method">'+['GET','POST','PATCH','DELETE'].map(x=>'<option '+(demo.method===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><label>Status <select data-grim-demo="status">'+['200','201','400','401','403','404','409','500'].map(x=>'<option '+(demo.status===x?'selected':'')+'>'+x+'</option>').join('')+'</select></label><pre id="grim-demo-result"></pre><p class="labnote">Combinações ilustrativas; o status real depende do servidor e do contrato.</p></div>';
 if(id==='term-fps')return '<div class="grim-demo"><h3>Orçamento de frame</h3><label>FPS <input type="number" min="1" max="360" data-grim-demo="fps" value="'+demo.fps+'"></label><p id="grim-demo-result"></p><p class="labnote">Ritmo regular idealizado; não é benchmark.</p></div>';
 if(id==='term-sprite')return '<div class="grim-demo"><h3>Calculadora de spritesheet</h3>'+[['width','Largura px'],['height','Altura px'],['cols','Colunas'],['lines','Linhas']].map(([k,l])=>'<label>'+l+' <input type="number" min="1" max="8192" data-grim-demo="'+k+'" value="'+demo[k]+'"></label>').join('')+'<p id="grim-demo-result"></p></div>';
 if(id==='term-delta')return '<div class="grim-demo"><h3>Movimento por tempo</h3><label>Velocidade (px/s) <input type="number" min="0" max="10000" data-grim-demo="speed" value="'+demo.speed+'"></label><label>Tempo (ms) <input type="number" min="0" max="10000" data-grim-demo="ms" value="'+demo.ms+'"></label><p id="grim-demo-result"></p></div>';
 return '';
}
function updateDemo(){const e=document.getElementById('grim-demo-result');if(!e)return;let v='';if(['term-status','tech-http'].includes(selected))v=statusDemo(demo.status,demo.method);else if(selected==='term-fps')v=frameTime(demo.fps)?.toFixed(2)+' ms por quadro';else if(selected==='term-sprite'){const g=grid(demo.width,demo.height,demo.cols,demo.lines);v=g?g.frames+' quadros · '+g.width.toFixed(2)+' × '+g.height.toFixed(2)+' px · '+(g.exact?'grade inteira':'grade fracionária'):'Dimensões inválidas.'}else if(selected==='term-delta')v=travel(demo.speed,demo.ms)?.toFixed(2)+' px percorridos';e.textContent=v}
function card(r,favs){return '<article class="grim-card"><div class="kicker">'+E(types[r.type])+' · '+E(r.cat)+'</div><h3>'+E(r.name)+'</h3><p>'+E(r.desc.length>170?r.desc.slice(0,170)+'…':r.desc)+'</p><div class="grim-actions"><button data-grim-open="'+r.id+'">Consultar</button><button data-grim-fav="'+r.id+'" aria-pressed="'+favs.includes(r.id)+'" aria-label="'+(favs.includes(r.id)?'Remover dos favoritos':'Adicionar aos favoritos')+'">'+(favs.includes(r.id)?'★':'☆')+'</button></div></article>'}
function detail(r){const f=P().favorites.includes(r.id);let more='';if(r.type==='tech')more='<h3>Exemplo</h3><p>'+E(r.example)+'</p><h3>Quando usar e cuidados</h3><p>'+E(r.when)+'</p>';
 if(r.type==='terms')more='<h3>Exemplo</h3><p>'+E(r.example)+'</p>'+demoUI(r.id);
 if(r.id==='tech-http')more+=demoUI(r.id);
 if(r.type==='guides')more='<h3>Próximos passos seguros</h3><p>'+E(r.example)+'</p>';
 if(r.type==='templates')more='<p>Modelo editável e copiável. Adapte ao teu projeto, valide permissões e não inclua segredos. Não executa nem instala nada.</p><textarea id="grim-template" class="track-textarea" rows="14" aria-label="Modelo editável">'+E(r.body)+'</textarea><div class="labcontrols"><button data-grim-copy>Copiar</button><button data-grim-download>Baixar '+(r.cat==='Skill'?'SKILL.md':'prompt.md')+'</button></div>';
 if(r.url)more+='<p><a href="'+E(r.url)+'" target="_blank" rel="noopener noreferrer">Abrir documentação / material oficial ↗</a></p>';
 if(r.rel&&byId.has(r.rel))more+='<button data-grim-open="'+r.rel+'">Consultar: '+E(byId.get(r.rel).name)+'</button>';
 if(r.type==='academy'){const locked=r.route==='module'&&!unlocked(r.index);more+='<p>Entrada na trilha original. '+(locked?'Este portal ainda está bloqueado pela progressão de fundamentos.':'O progresso existente será preservado.')+'</p><button class="primary" data-grim-route="'+r.id+'" '+(locked?'disabled':'')+'>Abrir '+(locked?'(bloqueado)':'na academia')+'</button>'}
 return '<section class="panel grim-detail"><div class="labcontrols"><button data-grim-back>← Resultados</button><button data-grim-fav="'+r.id+'" aria-pressed="'+f+'">'+(f?'★ Favoritado':'☆ Favoritar')+'</button></div><div class="kicker">'+E(r.cat)+'</div><h2>'+E(r.name)+'</h2><p>'+E(r.desc)+'</p>'+more+'</section>';
}
function compareUI(){const list=D.comparisons.filter(r=>r[2]===compareGroup),a=list.find(r=>r[0]===left)||list[0],b=list.find(r=>r[0]===right)||list[1];left=a[0];right=b[0];
 const options=(v)=>list.map(r=>'<option value="'+r[0]+'" '+(v===r[0]?'selected':'')+'>'+E(r[1])+'</option>').join('');
 return '<section class="panel"><h2>Comparador de tecnologias</h2><p>Não existe vencedor universal: escolhe conforme plataforma, equipe, requisitos e custo de manutenção. Comparações qualitativas; sem benchmark ou preço estimado.</p><label>Área <select data-grim-compare="group">'+[...new Set(D.comparisons.map(r=>r[2]))].map(x=>'<option '+(x===compareGroup?'selected':'')+'>'+E(x)+'</option>').join('')+'</select></label><div class="grim-compare"><label>Alternativa A <select data-grim-compare="left">'+options(left)+'</select></label><label>Alternativa B <select data-grim-compare="right">'+options(right)+'</select></label></div><div class="grim-table" role="table" aria-label="Comparação">'+[['Tecnologia',1],['Ambiente',3],['Ponto forte',4],['Cuidado',5],['Cenário',6]].map(([title,i])=>'<div role="row"><strong role="rowheader">'+title+'</strong><span role="cell">'+E(a[i])+'</span><span role="cell">'+E(b[i])+'</span></div>').join('')+'</div></section>';
}
function renderResults(){const e=document.getElementById('grim-results');if(!e)return;if(filter==='compare'){e.innerHTML=compareUI();return}if(selected&&byId.has(selected)){e.innerHTML=detail(byId.get(selected));updateDemo();return}
 const matches=search(query,filter),favs=P().favorites;
 e.innerHTML='<p class="grim-count" role="status">'+matches.length+' resultado(s)</p>'+(matches.length?'<div class="grim-grid">'+matches.map(r=>card(r,favs)).join('')+'</div>':'<section class="panel"><h3>Nenhum resultado</h3><p>Tenta um termo mais curto ou seleciona Tudo.</p></section>');
}
function render(){view.innerHTML='<div class="pagehead"><div class="kicker">BIBLIOTECA LIVRE · ALFA 1.8</div><h1>✦ Grimório do desenvolvedor</h1><p>Consulta tecnologias, conceitos, materiais e as práticas da academia. Não exige XP nem conclusão de trilhas.</p><button data-go="home">← Trilhas</button></div><section class="panel grim-header"><label for="grim-query">Pesquisar no grimório e na academia</label><input id="grim-query" type="search" maxlength="120" value="'+E(query)+'" placeholder="Ex.: Git, hitbox, skills, homologação"><div class="grim-filters" role="group" aria-label="Categorias">'+Object.entries(types).map(([id,l])=>'<button data-grim-filter="'+id+'" aria-pressed="'+(filter===id)+'">'+l+'</button>').join('')+'</div><p class="labnote">Busca por termos, sem distinção de acentos. Pesquisa local no índice da academia, não na internet.</p><p id="grim-note" role="status">'+E(note)+'</p></section><div id="grim-results"></div>';renderResults()}
function route(r){if(!r||r.type!=='academy')return false;if(r.route==='module'&&!unlocked(r.index))return false;navigate(r.route,r.index);if(page!==r.route)return false;if(r.lesson){const b=view.querySelector('[data-track-lesson="'+r.lesson+'"]');b?.click()}else if(r.tab){const attr=r.route==='studio'?'data-studio-tab':'data-agent-tab';view.querySelector('['+attr+'="'+r.tab+'"]')?.click()}return true}
function mount(){if(page!=='grimoire'){query='';selected='';filter='all';note=''}}
function announce(v){note=v;const e=document.getElementById('grim-note');if(e)e.textContent=v}
async function copy(){const e=document.getElementById('grim-template');if(!e)return;try{if(!navigator.clipboard||!window.isSecureContext)throw Error();await navigator.clipboard.writeText(e.value);announce('Copiado.')}catch{e.focus();e.select();announce('Texto selecionado. Ctrl+C para copiar.')}}
function download(){const e=document.getElementById('grim-template'),r=byId.get(selected);if(!e||r?.type!=='templates')return;const u=URL.createObjectURL(new Blob([e.value],{type:'text/markdown;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download=r.cat==='Skill'?'SKILL.md':'prompt.md';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
document.addEventListener('input',e=>{if(page!=='grimoire')return;if(e.target.id==='grim-query'){query=e.target.value.slice(0,120);selected='';if(filter==='compare')filter='all';for(const b of view.querySelectorAll('[data-grim-filter]'))b.setAttribute('aria-pressed',String(b.dataset.grimFilter===filter));renderResults()}else if(e.target.dataset.grimDemo&&Object.hasOwn(demo,e.target.dataset.grimDemo)){const k=e.target.dataset.grimDemo;if(typeof demo[k]==='number'){const v=Number(e.target.value);if(e.target.value===''||!Number.isFinite(v)||v<Number(e.target.min)||v>Number(e.target.max))return;demo[k]=Math.round(v)}else demo[k]=e.target.value;updateDemo()}});
document.addEventListener('change',e=>{if(page!=='grimoire')return;const k=e.target.dataset.grimCompare;if(k==='group'&&D.comparisons.some(x=>x[2]===e.target.value)){compareGroup=e.target.value;const list=D.comparisons.filter(x=>x[2]===compareGroup);left=list[0][0];right=list[1][0];renderResults()}else if(['left','right'].includes(k)&&D.comparisons.some(x=>x[0]===e.target.value&&x[2]===compareGroup)){if(k==='left')left=e.target.value;else right=e.target.value;renderResults()}});
document.addEventListener('click',e=>{if(page!=='grimoire')return;const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;if(Object.hasOwn(types,d.grimFilter)){filter=d.grimFilter;selected='';render();view.querySelector('[data-grim-filter="'+filter+'"]')?.focus();return}if(byId.has(d.grimOpen)){selected=d.grimOpen;renderResults();return}if(byId.has(d.grimFav)){const draft=document.getElementById('grim-template')?.value;toggle(d.grimFav);renderResults();const field=document.getElementById('grim-template');if(selected===d.grimFav&&field&&draft!==undefined)field.value=draft;return}if(b.hasAttribute('data-grim-back')){selected='';renderResults();return}if(d.grimRoute){route(byId.get(d.grimRoute));return}if(b.hasAttribute('data-grim-copy'))copy();if(b.hasAttribute('data-grim-download'))download()});
window.academyGrimoire={render,mount,sanitize,search,toggle,statusDemo,frameTime,grid,travel,route,stats:()=>({entries:rows.length,tech:D.tech.length,terms:D.terms.length,templates:D.templates.length,guides:D.guides.length,resources:D.resources.length,academy:rows.filter(r=>r.type==='academy').length})};
if(page==='grimoire')render();
})();
