# Estado do projeto

Atualizado em 2026-12-06.

## Fase atual
Fase 0 — documentação entregue para revisão. Fase 1 não autorizada nem iniciada. Não existe app executável, dependência instalada, build ou conteúdo educacional implementado.

## Concluído
- Inspeção da pasta: havia apenas um arquivo .textClipping, preservado e ignorado pelo Git.
- Diagnóstico de ambiente, fontes pedagógicas iniciais e verificação documental de compatibilidade.
- Produto/MVP, requisitos, arquitetura/diagrama, quatro ADRs, backlog, roadmap e plano de Fase 1.
- Estratégias de áudio, conteúdo, acessibilidade, qualidade, privacidade, desempenho e validação humana.
- Guia permanente AGENTS.md e READMEs em inglês/pt-BR.
- Repositório Git inicializado após constatar ausência de .git; remote autorizado acessível e sem referências na inspeção.

## Ambiente e Git
macOS 27.2.1 arm64; Node 24.20.0, npm 11.19.0, Git 2.53.0 e gh 2.106.0 no ambiente fora do sandbox. O prompt descrevia Windows 11; nenhum teste Windows executado.
No terminal restrito, Git encontra stub com developer path inválido; usar Git real com autorização do ambiente. gh está sem login, impedindo uso autenticado de PR via CLI até configuração. Acesso Git ao remote foi verificado separadamente com git ls-remote, que retornou sucesso sem refs.
Branch de trabalho: docs/discovery-planning, rastreando origin/docs/discovery-planning. Remote: https://github.com/tavysmikael/letrar-mobile.git.
Commit inicial: e684bbe — docs: define Letrar discovery and project foundation plan (31 arquivos). Push dessa branch concluído com sucesso em 2026-12-06.
Nenhum merge, release ou alteração de visibilidade/proteção foi executado. PR via CLI não criado porque gh está sem autenticação.

## Verificações já executadas
- Inspeção de arquivos e ausência de .git antes da inicialização.
- Versões de Node/npm/Git/gh e autenticação gh (não autenticada).
- git ls-remote no destino autorizado: sucesso, sem referências.
- Consulta a documentação oficial Expo e fontes iniciais UNESCO, IES, SciELO, Dunlosky e Acervo Paulo Freire; níveis de acesso/limitações em PEDAGOGY.md.
- git diff --cached --check: aprovado antes do commit inicial.
- Validação de links relativos via Perl: 30 arquivos Markdown, 36 links locais e zero links quebrados. A primeira tentativa foi bloqueada pelo sandbox; repetição autorizada fora dele passou.
- Diagnósticos do editor: nenhum erro encontrado. Isso não valida pedagogia, Markdown renderizado ou funcionamento mobile.
- Nenhum lint/typecheck/teste do app é aplicável: não há código executável.

## Decisões recentes
Monólito modular; Expo/Router/strict TypeScript; npm; SQLite; sem backend; áudio local revisado; conteúdo validado e versionado. SDK candidato documental é 58, sujeito a nova verificação na Fase 1.

## Bloqueios e validações pendentes
- Aprovação explícita antes de iniciar Fase 1.
- Produzir/licenciar/revisar áudio de onboarding para cumprir saída da Fase 1.
- Revisão EJA e aprofundamento da literatura brasileira antes de conteúdo validado.
- Dispositivos, toolchains Android/iOS e builds não verificados; adb/watchman não encontrados no PATH consultado.
- Autenticação gh necessária para PR via CLI; commit/push Git têm autorização específica ao remote.
- Licença MIT depende de confirmação; nome comercial não verificado.

## Dívidas técnicas
Não há código para auditar. Pendências de pesquisa, licenciamento e toolchain são tarefas explícitas, não funcionalidades concluídas.

## Próximo passo
Apresentar Fase 0 e aguardar aprovação. Depois seguir PHASE_1_PLAN.md começando por compatibilidade/ambiente, sem antecipar Fase 2.
