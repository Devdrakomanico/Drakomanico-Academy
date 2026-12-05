# Alfa 1.6 — O estúdio de desenvolvimento
Estúdio da trilha Game Dev + IA, acessível pelo menu e pela página de módulos.
- Arena de protótipos por turnos: movimento, alcance, defesa, contra-ataque, objetivo verificável. Arte esquemática própria em SVG, não motor de luta completo.
- Editor de SKILL.md: metadados, checklist, referências relativas, limites, prévia, cópia, download. Critérios heurísticos, sem instalação ou execução. Referências: https://developers.openai.com/plugins/build/skills e https://developers.openai.com/blog/eval-skills .
- Construtor de prompts por seis campos, validação de preenchimento, cópia/download e rascunho salvo explicitamente. Não envia mensagens a agentes.
- Auditoria fictícia com 8 caminhos, hashes ilustrativos, classificação, dry run, autorização didática e relatório. Não lê pastas reais nem remove arquivos.
- Ateliê com folha esquemática de 8 quadros, imagem local PNG/JPEG/WebP (10 MB, 8192 px por lado), grade, FPS, pivô, prévia de quadro e JSON de metadados. Imagem fica em memória, não vai ao backup, não é enviada. Animação respeita movimento reduzido. Recursos são liberados ao sair.
- Modelo de orçamento de frame: custos estimados, não benchmark. Meta <= 16,67 ms, qualidade mínima e cache.
- Estado studio16: 6 conclusões, rascunhos de skill e prompt salvos explicitamente. Validação de importação; backup/reset junto da jornada. Sem mudanças no XP e no progresso das três trilhas.
- Não inclua dados sensíveis nos rascunhos: exportações são JSON local sem criptografia.
