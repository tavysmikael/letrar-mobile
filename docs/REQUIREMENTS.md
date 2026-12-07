# Requisitos rastreáveis

Estado inicial: todos os requisitos funcionais abaixo estão planejados, sem implementação. Evidências serão ligadas aos IDs do backlog.

| ID     | Requisito                   | Aceitação                                                                                                 | Fase / tarefa      |
| ------ | --------------------------- | --------------------------------------------------------------------------------------------------------- | ------------------ |
| RF-01  | Primeiro uso sem internet   | Instalação limpa em modo avião abre onboarding e reproduz áudios empacotados                              | 1 / F1-06          |
| RF-02  | Perfil local sem cadastro   | Ícone identifica perfil e preferências sobrevivem ao reinício; nenhum dado identificador obrigatório      | 1 / F1-04          |
| RF-03  | Repetir orientação          | Toda ação essencial oferece áudio local repetível e alternativa visual, sem revelar resposta              | 1–2 / F1-05, F2-01 |
| RF-04  | Retomada automática         | Tentativa e posição da sessão salvas atomicamente, sem duplicação ao reabrir                              | 2 / F2-02          |
| RF-05  | Exercícios contextualizados | Quatro tipos acessíveis por toque; resposta, dica e feedback separados                                    | 2 / F2-01          |
| RF-06  | Progresso por habilidade    | IDs estáveis e evidências de domínio independentes de XP                                                  | 2–3 / F2-02, F3-01 |
| RF-07  | Exclusão de dados           | Confirmação acessível; exclusão transacional do perfil e dependências                                     | 2 / F2-03          |
| RF-08  | Nivelamento opcional        | Começar, pular e retomar sem punição                                                                      | 3 / F3-01          |
| RF-09  | Revisão espaçada            | Regras determinísticas com relógio injetável; dicas e retenção consideradas                               | 3 / F3-01          |
| RF-10  | Escrita e matemática        | Nome/traçado tolerante e valores monetários em centavos inteiros                                          | 4–5                |
| RNF-01 | Acessibilidade desde início | Alvos 64 unidades; contraste AA aplicável; leitor de tela, fontes ampliadas e movimento reduzido testados | Todas              |
| RNF-02 | Offline completo            | Conteúdo e instruções essenciais dentro da distribuição; nenhuma requisição obrigatória                   | Todas              |
| RNF-03 | Privacidade                 | Sem analytics, cadastro, microfone ou coleta desnecessária; revisão de permissões                         | Todas              |
| RNF-04 | Integridade                 | Migrações incrementais testadas, SQL parametrizado e falhas recuperáveis                                  | 1+                 |
| RNF-05 | Qualidade                   | Lint, tipos, testes e validação de conteúdo; domínio com meta de 80% linhas/branches quando existir       | 1+                 |
| RNF-06 | Desempenho                  | Medir inicialização, áudio, memória e tamanho em aparelho de referência                                   | 2+                 |
| RNF-07 | Conteúdo revisável          | Schema versionado, IDs únicos, referências/recursos válidos, estados draft/reviewed/approved              | 1+                 |

Nenhuma declaração de conformidade integral com WCAG/LGPD ou compatibilidade real de dispositivos decorre destes critérios. Ver [testes](TESTING.md), [acessibilidade](ACCESSIBILITY.md) e [riscos](RISKS.md).
