# Backlog priorizado

Gestão inicial versionada; sem duplicação em Issues/Projects. Estados: concluída, planejada, bloqueada. Cada linha é uma tarefa com objetivo/contexto e critérios verificáveis.

| ID / épico | Objetivo e contexto | Prioridade | Dependências | Aceitação / evidência | Estado |
| --- | --- | --- | --- | --- | --- |
| F0-01 / Descoberta | Inspecionar pasta, ferramentas e Git preservando usuário | P0 | Nenhuma | Diagnóstico real em PROJECT_STATUS.md | Concluída |
| F0-02 / Planejamento | Definir MVP, fronteiras, fontes, riscos e fases | P0 | F0-01 | PRODUCT, REQUIREMENTS, ADRs e ROADMAP coerentes | Concluída |
| F0-03 / Repositório | Versionar e enviar documentação ao remote autorizado | P1 | F0-02 | Commit e684bbe e push de docs/discovery-planning concluídos; verificações em PROJECT_STATUS.md | Concluída |
| F1-00 / Ambiente | Confirmar aprovação da fase e compatibilidade da stack | P0 | Aprovação Fase 1 | SDK/Node/módulos resolvidos, licenças registradas, doctor sem incompatibilidade não explicada | Planejada |
| F1-01 / Fundação | Inicializar Expo/Router e TypeScript strict preservando docs | P0 | F1-00 | App abre; rotas mínimas; npm lock único; scripts reais | Planejada |
| F1-02 / Qualidade | Lint, formato, Jest, RNTL, hooks e CI | P1 | F1-01 | CI reproduzível npm ci; falha real bloqueia; permissões read-only | Planejada |
| F1-03 / Interface | Tokens, botões, áudio/erro e telas acessíveis | P1 | F1-01 | Alvos 64, contraste medido, fontes ampliadas, labels e foco avaliados | Planejada |
| F1-04 / Dados | Perfil/ícone, preferências e migrações SQLite | P0 | F1-01 | Transação, reinício e upgrade preservam perfil; erro recuperável | Planejada |
| F1-05 / Áudio e conteúdo | Manifesto, schemas e gerenciador de áudio local | P0 | F1-01 | Recursos ausentes/IDs inválidos falham; sem sobreposição; revisão de instruções registrada | Planejada |
| F1-06 / Onboarding | Boas-vindas, prática de toque e perfil por áudio | P0 | F1-03/04/05 | Instalação limpa offline e retomada em Android/iOS; limitações separadas | Planejada |
| F1-07 / Verificação | Registrar evidências e preparar dev build | P0 | F1-02/06 | Checks passam; áudio, persistência, interrupções e leitores de tela avaliados; bloqueios explícitos | Planejada |
| F2-00 / Pedagogia | Revisar progressão e recursos de leitura com EJA | P0 | Pesquisa e revisor | Aprovação rastreável por exercício/áudio; conteúdo draft não distribuído como aprovado | Planejada |
| F2-01 / Leitura | Quatro tipos de exercício e feedback adulto | P1 | F1-07, F2-00, aprovação Fase 2 | RF-03/05; alternativa por toque e ausência de pistas | Planejada |
| F2-02 / Progresso | Sessão, tentativa, conquista e retomada | P0 | F2-01 | Commit atômico/idempotente; reinício no ponto salvo | Planejada |
| F2-03 / Privacidade | Exclusão acessível de dados locais | P1 | F1-04 | Confirmar, cancelar e remover dependências sem resíduos na base ativa | Planejada |
| F3-01 / Adaptação | Nivelamento e repetição espaçada | P1 | F2-02, aprovação Fase 3 | Relógio injetado, dicas/retenção, testes de fronteira e sem penalidade por tempo | Planejada |
| F4-01 / Escrita | Nome e traçado tolerante | P2 | Aprovação Fase 4 | Rubrica revisada e testes motores; sem alegação de reconhecimento confiável | Planejada |
| F5-01 / Matemática | Compras e troco contextualizados | P2 | Aprovação Fase 5 | Inteiros em centavos e revisão EJA | Planejada |
| F6-01 / Continuidade | Múltiplos perfis e lembretes opcionais | P3 | Aprovação Fase 6 | Isolamento de progresso, consentimento e sem punição | Planejada |
| F7-01 / Beta | Validar com dispositivos, EJA e pessoas | P0 | Aprovação Fase 7 | Evidências reais, revisão de segurança/licenças e nenhum bloqueio crítico | Planejada |
| F8-01 / Publicação | Preparar lojas e portfolio | P2 | Aprovação Fase 8 | Materiais reais, requisitos vigentes e autorização final | Planejada |

História central: como pessoa que ainda não lê, quero ouvir e repetir a orientação para realizar uma atividade com autonomia. Aceitação: áudio local, ícone testado, alternativa visual, resposta não revelada, modo avião e progresso salvo.
Riscos/bloqueios não são bugs de app inexistente: ver [registro](RISKS.md). Atualizar evidências ao concluir cada tarefa.
