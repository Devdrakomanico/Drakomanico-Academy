window.grimoireData={
  "tech": [
    [
      "html",
      "HTML / CSS",
      "Front-end",
      "Estrutura semântica e apresentação visual; base das interfaces web.",
      "A própria academia usa HTML para conteúdo e CSS para temas, animações e responsividade.",
      "Interfaces e protótipos web; não substitui regras de negócio no servidor.",
      "https://developer.mozilla.org/pt-BR/docs/Web"
    ],
    [
      "js",
      "JavaScript",
      "Front-end",
      "Linguagem para eventos, estados, lógica e interação no navegador; também usada no servidor.",
      "O laboratório de luta calcula alcance e atualiza a interface em JavaScript.",
      "Protótipos web e aplicações interativas; organizar módulos evita código acoplado.",
      "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript"
    ],
    [
      "ts",
      "TypeScript",
      "Front-end",
      "JavaScript com sistema de tipos estático e ferramentas de análise.",
      "Definir interfaces de Fighter, Attack e GameState ajuda a detectar contratos inconsistentes.",
      "Projetos com vários módulos e colaboradores; tipos não substituem validação em runtime.",
      "https://www.typescriptlang.org/docs/"
    ],
    [
      "react",
      "React",
      "Front-end",
      "Biblioteca de interfaces baseada em componentes e estado.",
      "Separar HUD, menu, lista de personagens e configurações em componentes.",
      "Interfaces complexas; não é motor de jogos e exige decisões adicionais de arquitetura.",
      "https://react.dev/learn"
    ],
    [
      "vue",
      "Vue",
      "Front-end",
      "Framework progressivo de interfaces com componentes e reatividade.",
      "Criar painel de gerenciamento de personagens com dados reativos.",
      "Interfaces web; verificar ecossistema, equipe e requisitos antes de escolher.",
      "https://vuejs.org/guide/introduction.html"
    ],
    [
      "node",
      "Node.js",
      "Backend",
      "Ambiente de execução de JavaScript fora do navegador.",
      "Criar uma API de ranking com validação no servidor.",
      "Serviços e ferramentas JS; tarefas pesadas de CPU podem exigir isolamento.",
      "https://nodejs.org/en/learn"
    ],
    [
      "python",
      "Python",
      "Backend",
      "Linguagem de propósito geral usada em automação, serviços e análise de dados.",
      "Criar ferramenta que compara hashes dos sprites sem alterar os originais.",
      "Scripts e backend; avaliar desempenho e distribuição para o caso de uso.",
      "https://docs.python.org/3/"
    ],
    [
      "sql",
      "SQL",
      "Dados",
      "Linguagem para consultar e modificar dados relacionais.",
      "Consultar melhores pontuações com ordenação e limite.",
      "Dados estruturados; use parâmetros, permissões e transações adequadas.",
      "https://www.postgresql.org/docs/current/tutorial-sql.html"
    ],
    [
      "postgres",
      "PostgreSQL",
      "Dados",
      "Banco relacional cliente-servidor com transações e restrições.",
      "Armazenar contas e resultados de um ranking online.",
      "Aplicações multiusuário; requer administração e backup.",
      "https://www.postgresql.org/docs/"
    ],
    [
      "sqlite",
      "SQLite",
      "Dados",
      "Banco relacional embutido, normalmente armazenado em arquivo.",
      "Salvar catálogo e progresso de uma ferramenta local.",
      "Aplicações locais e cargas adequadas; avaliar concorrência antes de usar em serviço compartilhado.",
      "https://www.sqlite.org/docs.html"
    ],
    [
      "git",
      "Git",
      "Colaboração",
      "Versionamento distribuído de arquivos rastreados.",
      "Registrar um checkpoint da animação de Mordrak com commit identificado.",
      "Histórico, branches e revisão; não é backup automático de arquivos ignorados.",
      "https://git-scm.com/book/en/v2"
    ],
    [
      "github",
      "GitHub",
      "Colaboração",
      "Hospedagem de repositórios Git e ferramentas de colaboração.",
      "Abrir PR para revisar o diff de um remake de personagem.",
      "Colaboração e automação; Git pode funcionar sem GitHub.",
      "https://docs.github.com/"
    ],
    [
      "trello",
      "Trello",
      "Colaboração",
      "Quadros e cartões para visualizar demandas e fluxo de trabalho.",
      "Card de correção com descrição, reprodução e aceite.",
      "Organizar tarefas; não substitui versionamento ou testes.",
      "https://support.atlassian.com/trello/"
    ],
    [
      "docker",
      "Docker",
      "Infraestrutura",
      "Empacotamento e execução de aplicações em containers.",
      "Reproduzir o ambiente de um backend de ranking.",
      "Ambientes reproduzíveis; containers não são garantia absoluta de isolamento nem backup.",
      "https://docs.docker.com/get-started/"
    ],
    [
      "actions",
      "GitHub Actions",
      "Infraestrutura",
      "Automação de workflows no repositório.",
      "Executar testes em pull requests e gerar artefato de build.",
      "CI/CD; proteger credenciais e controlar permissões antes de publicar.",
      "https://docs.github.com/en/actions"
    ],
    [
      "http",
      "HTTP / REST",
      "Infraestrutura",
      "HTTP define comunicação entre cliente e servidor; REST é um estilo arquitetural.",
      "Front envia GET para consultar ranking e interpreta o status.",
      "Integração de serviços; não trate todo JSON sobre HTTP como REST automaticamente.",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP"
    ],
    [
      "canvas",
      "Canvas 2D",
      "Game Dev",
      "API de desenho em pixels no navegador.",
      "Desenhar lutadores, hitboxes e cenários em um loop de renderização.",
      "Jogos 2D web; colisões, estados e assets precisam de implementação própria ou biblioteca.",
      "https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API"
    ],
    [
      "phaser",
      "Phaser",
      "Game Dev",
      "Framework voltado a jogos 2D para web.",
      "Criar cenas, sprites, entrada e colisões em um jogo de exploração.",
      "Jogos 2D no navegador; requer avaliar compatibilidade e arquitetura.",
      "https://docs.phaser.io/"
    ],
    [
      "godot",
      "Godot",
      "Game Dev",
      "Motor de jogos com editor, cenas, nós e recursos 2D/3D.",
      "Separar lutador, HUD e arena em cenas reutilizáveis.",
      "Jogos com editor e exportação; avaliar plataforma e restrições da exportação.",
      "https://docs.godotengine.org/"
    ],
    [
      "unity",
      "Unity",
      "Game Dev",
      "Motor com editor, componentes e scripting em C#.",
      "Montar cenas, colisores, animações e lógica de um jogo.",
      "Projetos 2D/3D; conferir termos, hardware e plataformas desejadas.",
      "https://docs.unity3d.com/"
    ],
    [
      "unreal",
      "Unreal Engine",
      "Game Dev",
      "Motor com ferramentas de produção 3D, Blueprints e C++.",
      "Prototipar cenário 3D com interação e animação.",
      "Projetos que justificam a complexidade do motor; considerar requisitos e licenciamento.",
      "https://dev.epicgames.com/documentation/en-us/unreal-engine"
    ],
    [
      "chatgpt",
      "ChatGPT",
      "IA",
      "Assistente para análise, planejamento, explicação e elaboração de requisitos.",
      "Transformar uma ideia de golpe de chefe em escopo, critérios e testes.",
      "Trabalho de concepção e revisão; acesso a arquivos e ferramentas depende do ambiente.",
      "https://help.openai.com/"
    ],
    [
      "codex",
      "Codex",
      "IA",
      "Agente de desenvolvimento para tarefas em projetos acessíveis.",
      "Inspecionar a branch correta, implementar bloco aprovado e reportar testes.",
      "Mudanças de código; verificar permissões, diff e evidências reais.",
      "https://developers.openai.com/learn/codex"
    ],
    [
      "skills",
      "Agent Skills",
      "IA",
      "Fluxos reutilizáveis organizados em pastas com SKILL.md e recursos opcionais.",
      "Skill de revisão de sprites acionada em tarefas de consistência visual.",
      "Rotinas repetidas; descrição específica, referências sob demanda e testes de seleção.",
      "https://developers.openai.com/plugins/concepts/skills"
    ],
    [
      "agentsmd",
      "AGENTS.md",
      "IA",
      "Instruções de projeto para agentes, com convenções e comandos pertinentes.",
      "Registrar comandos de teste e regra de preservar a build estável.",
      "Orientação geral do projeto; manter curta e atualizada, sem segredos.",
      "https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex"
    ]
  ],
  "terms": [
    [
      "api",
      "API",
      "Web",
      "Contrato de comunicação entre componentes.",
      "O front consulta uma API de ranking sem acessar diretamente o banco.",
      "http"
    ],
    [
      "json",
      "JSON",
      "Web",
      "Formato textual de dados com objetos, arrays e valores.",
      "{\"player\":\"Nyx\",\"score\":120}",
      "http"
    ],
    [
      "status",
      "HTTP status",
      "Web",
      "Código que descreve o resultado de uma resposta HTTP.",
      "200 sucesso; 400 solicitação inválida; 401 autenticação necessária; 403 acesso recusado; 404 não encontrado; 500 erro interno.",
      "http"
    ],
    [
      "cors",
      "CORS",
      "Web",
      "Política de navegador para permitir leitura de recursos de outras origens.",
      "Um front em outra origem pode precisar de cabeçalhos adequados do servidor.",
      "http"
    ],
    [
      "auth",
      "Autenticação e autorização",
      "Segurança",
      "Autenticação identifica; autorização decide o que a identidade pode fazer.",
      "Login válido não concede automaticamente permissão de administrador.",
      ""
    ],
    [
      "hash",
      "Hash de conteúdo",
      "Segurança",
      "Resumo computado dos bytes; pode ajudar a identificar conteúdo igual.",
      "Dois PNGs com mesmo SHA-256 são candidatos a comparação de duplicatas; caminhos ainda importam.",
      "git"
    ],
    [
      "branch",
      "Branch",
      "Git",
      "Referência móvel a uma linha de commits.",
      "dev/mordrak permite isolar alterações antes de integrar.",
      "git"
    ],
    [
      "commit",
      "Commit",
      "Git",
      "Registro identificado de uma versão de arquivos rastreados e seus metadados.",
      "Um SHA identifica o checkpoint, não o nome de um ZIP.",
      "git"
    ],
    [
      "pr",
      "Pull request / PR",
      "Git",
      "Proposta de integrar mudanças, com espaço para revisão.",
      "Revisar diff e testes antes de mesclar uma branch.",
      "github"
    ],
    [
      "diff",
      "Diff",
      "Git",
      "Comparação entre versões de conteúdo.",
      "Conferir se uma mudança artística alterou regras de dano.",
      "git"
    ],
    [
      "merge",
      "Merge e conflito",
      "Git",
      "Integração de históricos; conflito requer decidir como combinar mudanças incompatíveis.",
      "Dois agentes alteram a mesma função; revisar ambos antes de resolver.",
      "git"
    ],
    [
      "dev",
      "DEV / HML / PROD",
      "Entrega",
      "Ambientes de desenvolvimento, homologação e produção.",
      "Testar uma candidata em HML antes de liberar clientes.",
      ""
    ],
    [
      "deploy",
      "Deploy",
      "Entrega",
      "Disponibilização de uma versão em um ambiente.",
      "Publicar uma build validada com autorização.",
      "actions"
    ],
    [
      "rollback",
      "Rollback",
      "Entrega",
      "Retorno controlado a um estado anterior compatível.",
      "Restaurar uma versão estável; verificar migrações e dados.",
      ""
    ],
    [
      "cicd",
      "CI/CD",
      "Entrega",
      "Integração contínua e práticas de entrega ou implantação automatizada.",
      "Testes no PR e publicação mediante as regras de aprovação.",
      "actions"
    ],
    [
      "regression",
      "Regressão",
      "Qualidade",
      "Falha introduzida em comportamento que funcionava anteriormente.",
      "Um novo sprite quebra o carregamento da arena antiga.",
      ""
    ],
    [
      "smoke",
      "Smoke test",
      "Qualidade",
      "Teste rápido das funções críticas de uma versão.",
      "Abrir jogo, selecionar personagem e iniciar combate.",
      ""
    ],
    [
      "accept",
      "Critério de aceite",
      "Qualidade",
      "Condição verificável de uma entrega.",
      "O golpe mantém dano e timing anteriores e não atravessa a defesa indevidamente.",
      ""
    ],
    [
      "logs",
      "Logs",
      "Qualidade",
      "Registros de eventos que ajudam diagnóstico e auditoria.",
      "Registrar código de erro e contexto mínimo, nunca senha.",
      ""
    ],
    [
      "gameloop",
      "Game loop",
      "Game Dev",
      "Ciclo que atualiza simulação e renderiza o jogo.",
      "Entrada → atualização de estado → desenho.",
      "canvas"
    ],
    [
      "delta",
      "Delta time",
      "Game Dev",
      "Tempo decorrido usado em cálculos dependentes do tempo.",
      "Movimento de 120 px/s durante 0,016 s: 1,92 px.",
      "canvas"
    ],
    [
      "hitbox",
      "Hitbox / hurtbox",
      "Game Dev",
      "Regiões de ataque e regiões vulneráveis usadas em colisões.",
      "O alcance do golpe deve ser testado separadamente da aparência do sprite.",
      ""
    ],
    [
      "sprite",
      "Spritesheet e pivô",
      "Game Dev",
      "Folha de quadros e ponto de referência para posicionamento.",
      "Uma grade de 4×2 contém oito quadros; pivô nos pés facilita alinhamento.",
      "canvas"
    ],
    [
      "fps",
      "FPS / frame time",
      "Game Dev",
      "Quadros por segundo e duração de um quadro, em condições de ritmo regular.",
      "60 FPS corresponde a cerca de 16,67 ms por quadro.",
      ""
    ],
    [
      "state",
      "Máquina de estados",
      "Game Dev",
      "Estados explícitos e transições válidas.",
      "idle → attack → recovery → idle; bloquear ações incompatíveis.",
      ""
    ],
    [
      "context",
      "Contexto e tokens",
      "IA",
      "Informações disponíveis ao modelo; tokens são unidades de representação do texto e outros dados.",
      "Enviar diff e critérios relevantes em vez de repetir todos os chats. Custo real depende do modelo e uso.",
      "codex"
    ],
    [
      "skill",
      "SKILL.md",
      "IA",
      "Arquivo de metadados e instruções de uma skill.",
      "Uma skill de auditoria local define quando usar, passos e limites.",
      "skills"
    ],
    [
      "handoff",
      "Handoff / checkpoint",
      "IA",
      "Registro de continuidade com base, evidências e próxima ação.",
      "Ao trocar de chat, fornecer branch, SHA, decisões, testes e pendências.",
      "agentsmd"
    ],
    [
      "dryrun",
      "Dry run",
      "Segurança",
      "Prévia que procura mostrar efeitos sem executar a mudança final.",
      "Antes de limpar arquivos, gerar inventário e plano; verificar se o comando realmente é não destrutivo.",
      "git"
    ],
    [
      "prompt",
      "Prompt / escopo",
      "IA",
      "Instrução com objetivo, contexto, restrições e resultado esperado.",
      "Alterar somente o ataque indicado e preservar controles e IA.",
      "codex"
    ]
  ],
  "templates": [
    [
      "p-scope",
      "Prompt de desenvolvimento por bloco",
      "Prompt",
      "Objetivo: [resultado observável]\nBase: [branch e SHA verificados]\nEscopo: [arquivos/funcionalidades]\nPreservar: [regras e interfaces]\nAceite: [casos de teste]\nEntregar: diff, resultados reais, limitações e próximo bloco.\nNão publique nem altere outros arquivos sem autorização."
    ],
    [
      "p-audit",
      "Auditoria local sem exclusão",
      "Prompt",
      "Modo somente leitura. Confirme a raiz, git status e checkpoint. Inventarie arquivos grandes, duplicatas por hash, referências e backups. Classifique preservar, investigar ou candidato a arquivar. Não siga links externos. Não mova, exclua ou sobrescreva. Apresente riscos e aguarde aprovação específica."
    ],
    [
      "p-art",
      "Passagem de lápis dos sprites",
      "Prompt",
      "Use a referência artística aprovada. Compare todos os quadros do personagem: proporções, silhueta, paleta, pivô e timing. Preserve fontes e mecânicas. Proponha antes/depois, verifique colisões e informe se não puder inspecionar visualmente."
    ],
    [
      "p-skill",
      "Auditoria de skills",
      "Prompt",
      "Liste skills disponíveis, propósito, gatilho e referências. Identifique sobreposição e instruções obsoletas. Sugira consolidação sem editar. Defina casos positivos e negativos de seleção, compare qualidade antes/depois e não prometa economia fixa de tokens."
    ],
    [
      "p-bug",
      "Investigar bug sem refatoração geral",
      "Prompt",
      "Reproduza o bug [descrição]. Confirme base e ambiente. Registre esperado/observado, logs sem segredos e hipótese. Proponha menor alteração segura. Rode teste de reprodução e regressões disponíveis. Não declare sucesso sem evidência."
    ],
    [
      "p-handoff",
      "Continuidade entre chats",
      "Prompt",
      "Registre repositório, branch, SHA confirmado, build estável, objetivo atual, arquivos alterados, decisões, testes executados e pendentes, riscos e próximo bloco. Não invente identificadores. Remova credenciais. Mantenha curto e verificável."
    ],
    [
      "s-review",
      "Skill de revisão de código",
      "Skill",
      "---\nname: revisar-diff\ndescription: Revisar mudanças de código antes de homologar um bloco de desenvolvimento.\n---\n# Revisar diff\n1. Confirme base, objetivo e escopo.\n2. Leia mudanças e contratos afetados.\n3. Verifique regressões, permissões e testes.\n4. Registre achados com evidências e gravidade.\nNão publique ou edite fora do escopo. Não invente testes."
    ],
    [
      "s-assets",
      "Skill de inventário de assets",
      "Skill",
      "---\nname: inventariar-assets\ndescription: Inventariar assets e referências de um jogo antes de organizar ou arquivar arquivos.\n---\n# Inventário\n1. Confirme raiz e versão.\n2. Liste fontes, derivados, hashes e referências.\n3. Separe candidatos regeneráveis de arquivos necessários.\n4. Apresente riscos, backups e plano somente leitura.\nNenhuma exclusão ou movimentação sem aprovação."
    ],
    [
      "s-qa",
      "Skill de homologação",
      "Skill",
      "---\nname: validar-candidata\ndescription: Validar uma build candidata de software antes de propor aprovação.\n---\n# Homologação\n1. Confirme versão e ambiente.\n2. Execute casos relevantes e regressões disponíveis.\n3. Separe resultados observados de testes pendentes.\n4. Liste bloqueios e recomendação.\nNão publique sem autorização."
    ],
    [
      "s-context",
      "Skill de contexto enxuto",
      "Skill",
      "---\nname: preparar-contexto\ndescription: Preparar contexto verificável e focado para delegar uma tarefa a um agente.\n---\n# Contexto\n1. Identifique objetivo, base e arquivos relevantes.\n2. Resuma histórico em decisões e pendências.\n3. Remova segredos e duplicatas.\n4. Referencie detalhes sob demanda e confirme critérios de aceite."
    ]
  ],
  "guides": [
    [
      "g-drift",
      "O agente mudou coisas fora do escopo",
      "IA",
      "Compare git status e diff com o checkpoint; identifique mudanças autorizadas e não autorizadas; não reverta trabalho alheio sem confirmação.",
      "Restrinja o próximo bloco, explicite arquivos e contratos preservados, peça correção candidata e testes.",
      "p-scope"
    ],
    [
      "g-context",
      "O agente esqueceu o projeto ao trocar de chat",
      "IA",
      "Confirme repositório, branch e SHA; leia README e handoff; compare a build estável com a atual.",
      "Prepare handoff curto e forneça arquivos relevantes. Não dependa apenas da memória do chat.",
      "p-handoff"
    ],
    [
      "g-bloat",
      "Skills demais ou respostas inconsistentes",
      "IA",
      "Liste skills e descrições; procure gatilhos sobrepostos, cópias e referências obsoletas.",
      "Teste seleção e resultado em casos representativos; consolide apenas redundâncias confirmadas.",
      "p-skill"
    ],
    [
      "g-duplicate",
      "Pastas repetidas e disco cheio",
      "Arquivos",
      "Inventário somente leitura: tamanho, hash, referências, Git e backups; preserve arquivos não rastreados e saves.",
      "Apresente plano e autorização específica; arquivar ou excluir só após validar recuperação.",
      "p-audit"
    ],
    [
      "g-visual",
      "Personagem muda de aparência entre quadros",
      "Game Dev",
      "Compare silhueta, escala, paleta, pivô e timing em uma folha de contato.",
      "Use referência aprovada; harmonize os quadros e valide hitboxes separadamente.",
      "p-art"
    ],
    [
      "g-fps",
      "Jogo fica lento com efeitos",
      "Game Dev",
      "Reproduza em hardware alvo; meça frame time e identifique lógica, renderização, assets ou coleta de lixo.",
      "Mude uma variável por vez, compare qualidade e medições; não invente benchmark.",
      "p-bug"
    ],
    [
      "g-api",
      "Front recebe erro da API",
      "Web",
      "Confirme URL, método, payload, status e logs autorizados; diferencie 4xx e 5xx.",
      "Corrija contrato, autenticação ou erro do servidor conforme evidência; teste novamente.",
      "p-bug"
    ],
    [
      "g-hml",
      "Funciona em DEV, falha em HML",
      "Entrega",
      "Compare versão, configuração, dependências, dados e migrações sem expor segredos.",
      "Reproduza em ambiente seguro, corrija, revalide e só então proponha deploy.",
      "s-qa"
    ],
    [
      "g-git",
      "Conflito de merge ou branch errada",
      "Git",
      "Confirme status, branch, SHA e trabalho local; faça backup de mudanças não commitadas.",
      "Planeje resolução com o responsável; não use reset destrutivo ou force push para esconder conflito.",
      "s-review"
    ],
    [
      "g-test",
      "Agente diz que todos os testes passaram",
      "Qualidade",
      "Peça comandos, ambiente, saídas e lista de testes pendentes; compare com critérios.",
      "Separe teste lógico, simulação, inspeção visual e benchmark real. Bloqueie aceite sem evidência suficiente.",
      "s-qa"
    ]
  ],
  "resources": [
    [
      "r-mdn",
      "MDN Web Docs",
      "Web",
      "Referência e aprendizado de HTML, CSS, JavaScript e APIs do navegador.",
      "https://developer.mozilla.org/pt-BR/docs/Web"
    ],
    [
      "r-http",
      "MDN · códigos HTTP",
      "Web",
      "Consulta de códigos de resposta e significados.",
      "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status"
    ],
    [
      "r-git",
      "Pro Git",
      "Git",
      "Livro de fundamentos e workflows de versionamento.",
      "https://git-scm.com/book/en/v2"
    ],
    [
      "r-pr",
      "GitHub · pull requests",
      "Git",
      "Criar, revisar e integrar propostas de alterações.",
      "https://docs.github.com/en/pull-requests"
    ],
    [
      "r-godot",
      "Godot · documentação",
      "Game Dev",
      "Tutoriais e referência de cenas, nós e motores 2D/3D.",
      "https://docs.godotengine.org/"
    ],
    [
      "r-phaser",
      "Phaser · documentação",
      "Game Dev",
      "Referência de cenas, sprites e APIs de jogos web.",
      "https://docs.phaser.io/"
    ],
    [
      "r-docker",
      "Docker · Getting started",
      "Entrega",
      "Fundamentos de containers e imagens.",
      "https://docs.docker.com/get-started/"
    ],
    [
      "r-codex",
      "OpenAI · Aprender Codex",
      "IA",
      "Central oficial com guias, demonstrações e vídeos de Codex.",
      "https://developers.openai.com/learn/codex"
    ],
    [
      "r-skills",
      "OpenAI · Conceitos de skills",
      "IA",
      "Estrutura e finalidade das skills reutilizáveis.",
      "https://developers.openai.com/plugins/concepts/skills"
    ],
    [
      "r-buildskills",
      "OpenAI · Construir skills",
      "IA",
      "Orientações de arquivos, instruções e recursos auxiliares.",
      "https://developers.openai.com/plugins/build/skills"
    ],
    [
      "r-opt",
      "OpenAI · Skills e prompts enxutos",
      "IA",
      "Orientações para evitar sobrecarga e melhorar a seleção de skills.",
      "https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra"
    ],
    [
      "r-flow",
      "OpenAI · Fluxos de desenvolvimento",
      "IA",
      "Exemplos de desenvolvimento iterativo, documentação e skills.",
      "https://developers.openai.com/cookbook/examples/codex/iterating-development-workflows-with-codex"
    ],
    [
      "r-eval",
      "OpenAI · Testes de skills",
      "IA",
      "Como avaliar sistematicamente seleção e resultado.",
      "https://developers.openai.com/blog/eval-skills"
    ],
    [
      "r-sql",
      "PostgreSQL · tutorial SQL",
      "Dados",
      "Introdução a consultas e banco relacional.",
      "https://www.postgresql.org/docs/current/tutorial-sql.html"
    ]
  ],
  "comparisons": [
    [
      "canvas",
      "Canvas 2D",
      "Game Dev",
      "Browser / JavaScript",
      "Baixa infraestrutura; código manual",
      "Loop, colisões e assets próprios",
      "Protótipo pequeno ou aula de fundamentos"
    ],
    [
      "phaser",
      "Phaser",
      "Game Dev",
      "Browser / JS ou TS",
      "Framework de cenas e sprites",
      "Aprender APIs e estrutura do framework",
      "Jogo 2D web com sistemas prontos"
    ],
    [
      "godot",
      "Godot",
      "Game Dev",
      "Editor / GDScript ou C#",
      "Cenas, nós e ferramentas de engine",
      "Exportação e compatibilidade por plataforma",
      "Jogo 2D ou 3D com editor"
    ],
    [
      "unity",
      "Unity",
      "Game Dev",
      "Editor / C#",
      "Componentes, editor e ecossistema",
      "Licenciamento, tamanho e configuração",
      "Equipe que precisa do ecossistema Unity"
    ],
    [
      "unreal",
      "Unreal Engine",
      "Game Dev",
      "Editor / Blueprint e C++",
      "Ferramentas robustas de produção 3D",
      "Complexidade e hardware",
      "Projeto 3D que justifica esse conjunto"
    ],
    [
      "js",
      "JavaScript sem framework",
      "Front-end",
      "Browser / JS",
      "Poucas dependências e controle direto",
      "Organização manual de componentes",
      "Site pequeno e exercícios"
    ],
    [
      "react",
      "React",
      "Front-end",
      "Browser / JS ou TS",
      "Componentes e estado declarativo",
      "Escolher ferramentas adicionais",
      "Interface com muitos estados e componentes"
    ],
    [
      "vue",
      "Vue",
      "Front-end",
      "Browser / JS ou TS",
      "Reatividade e componentes",
      "Conhecer convenções e ferramentas",
      "Interface interativa modular"
    ],
    [
      "sqlite",
      "SQLite",
      "Dados",
      "Banco embutido / arquivo",
      "Instalação simples e uso local",
      "Concorrência e operação compartilhada",
      "Progresso local e catálogo"
    ],
    [
      "postgres",
      "PostgreSQL",
      "Dados",
      "Servidor de banco relacional",
      "Concorrência, transações, restrições",
      "Operação, configuração e backup",
      "Serviço multiusuário com dados relacionais"
    ]
  ]
};
