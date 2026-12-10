<div align="center">

<img src="assets/academy-emblem.svg" alt="Emblema da Academy" width="120" />

# 🐉 DRAKOMANICO ACADEMY

**Aprender tecnologia como uma jornada de evolução.**

![Versão: Beta 1.0](https://img.shields.io/badge/Vers%C3%A3o-Beta%201.0-69479b?style=flat-square) ![Stack: HTML · CSS · JS](https://img.shields.io/badge/Stack-HTML%20%C2%B7%20CSS%20%C2%B7%20JS-69479b?style=flat-square) ![Execução: Local](https://img.shields.io/badge/Execu%C3%A7%C3%A3o-Local-69479b?style=flat-square) ![Estado: Beta em validação](https://img.shields.io/badge/Estado-Beta%20em%20valida%C3%A7%C3%A3o-69479b?style=flat-square)

[Portfólio Drakomanico](https://github.com/Devdrakomanico) · [YouTube](https://www.youtube.com/@drakomanico) · [Instagram](https://www.instagram.com/drakomanico/)

</div>

---

## Visão do projeto

Uma academia de estudo gamificada que combina fundamentos de desenvolvimento, prática simulada e criação de jogos assistida por inteligência artificial. Nyx orienta a jornada, enquanto o progresso permanece no navegador.

| Trilha | Foco |
| :--- | :--- |
| Fundamentos | Conceitos e ferramentas de desenvolvimento |
| Empresa virtual | Prática simulada e colaboração |
| Game Dev + IA | Prototipagem e desenvolvimento assistido |

### Recursos da Alfa 2.0

- Estúdio, central de agentes e Grimório.
- Mapa de ascensão com três especializações, 12 habilidades e 24 etapas.
- Campanhas, projetos de portfólio autoavaliados e certificados simbólicos.
- Persistência local e exportação de progresso.

### Engenharia e decisões de projeto

HTML, CSS e JavaScript organizados em módulos de interface e comportamento; armazenamento local via localStorage; distribuição estática sem backend ou chave de API. A estrutura favorece execução local e publicação estática.

**Limites atuais:** os agentes e as avaliações são simulações; não há certificação oficial, execução de código submetido ou sincronização entre dispositivos. A homologação integral em navegador real e a publicação via Pages ainda precisam de confirmação.

### Guia rápido e documentação

## Executar
Clone ou baixe o repositório inteiro, mantendo index.html e assets juntos. Abra index.html ou use um servidor estático local (por exemplo, python -m http.server 8000 na raiz). Nenhum backend ou chave de API é necessário.
## GitHub Pages
Preparado para servir da raiz: Settings > Pages > Build and deployment > Deploy from a branch > main > /(root) > Save. O endereço esperado após ativação é https://devdrakomanico.github.io/Drakomanico-Academy/ . Pages ativado pelo proprietário; disponibilidade e implantação da versão mais recente devem ser verificadas. Documentação: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site .
## Dados e privacidade
Progresso salvo no localStorage do navegador, sem conta ou sincronização. Exporte o JSON no perfil antes de mudar de computador, navegador ou de file:// para GitHub Pages; origens diferentes não compartilham armazenamento. Não inclua segredos em rascunhos ou backups. Agentes, missões e benchmarks são simulações.
## Validação
Veja docs/ALFA-1.9.md e tests/smoke-browser.py. A suíte usa Python Playwright e Chromium, precisa ser executada em ambiente com o repositório completo. Não confunda teste simulado com teste real.

## Alfa 2.0
Mapa de ascensão, três especializações, campanhas, projetos de portfólio autoavaliados e certificados simbólicos. Ver [notas da Alfa 2.0](docs/ALFA-2.0.md). Progresso anterior preservado, novas etapas sem alterar XP original.

## Beta 1.0 | A chegada dos primeiros aventureiros

**Beta para testes**, não versão final homologada. Arena com 180 questões autorais, seis aulas e 30 temas de Segurança da Informação, revisão rápida, folha de estudos, diagnóstico e simulados. Três trilhas e progresso anterior preservados.

- [Guia dos primeiros estudantes](docs/BETA-1.0.md)
- [Relatar um problema ou sugerir uma melhoria](https://github.com/Devdrakomanico/Drakomanico-Academy/issues/new?template=feedback-beta.md) (relatos públicos, sem dados pessoais)
- [Testes no GitHub Actions](https://github.com/Devdrakomanico/Drakomanico-Academy/actions) (resultado depende da execução do workflow)

Para testar localmente: `python -m http.server 8000` e abrir http://localhost:8000. Para homologar: `node tests/check-static.mjs`, `pip install playwright==1.51.0`, `python -m playwright install chromium`, `python tests/smoke-browser.py`.

## Beta 1.0.1 — acesso direto à disciplina
[Segurança da Informação / Arena de provas](https://devdrakomanico.github.io/Drakomanico-Academy/?area=seguranca-da-informacao). O parâmetro de entrada abre a Arena quando a página carrega, sem exigir rota de servidor; também funciona com index.html local. A navegação interna permanece inalterada e recarregar o link abre novamente a Arena. Os 180 itens e dados locais não foram modificados.

## Beta 1.1 | Provas 2 — Inovação Tecnológica
[Acesso direto](https://devdrakomanico.github.io/Drakomanico-Academy/?area=inovacao-tecnologica). Banco independente com 129 questões, 4 apostilas e 16 temas. A Arena original permanece intacta.
