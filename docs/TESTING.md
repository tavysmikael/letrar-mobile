# Estratégia de testes

Fase 0 não tinha código. A Fase 1 implementa testes Jest/RNTL e integração Node com SQLite real e pipeline. Resultados e limitações em [evidências](PHASE_1_EVIDENCE.md).

- Unitários: avaliação, progressão, revisão com relógio injetado, domínio, dinheiro em centavos e validação. Meta 80% linhas/branches do domínio quando houver regras; qualidade dos cenários prevalece.
- Componentes: interações, estados, erros, labels e opções com RNTL/jest-expo compatíveis com SDK.
- Integração: SQLite real, migrações a partir de versão anterior, rollback, repos, retomada/idempotência e carregamento de recursos.
- E2E: avaliar Maestro após toolchain; onboarding → perfil → lição → feedback → fechar/reabrir → progresso. Não aceitar mocks de SQLite como evidência de persistência real.
- Manuais: instalação limpa em modo avião (sem download inicial), background, chamadas/interrupções, perda de fone, baixo armazenamento, encerramento abrupto, fontes ampliadas, TalkBack/VoiceOver e exclusão de dados.

Fase 1 testa perfil e onboarding; Fase 2 amplia fluxo de lição. CI executará checks de formato, lint, tipos, testes e conteúdo; cobertura só após código real.
Cada evidência deve incluir commit, comando, resultado, data, plataforma/aparelho e limitações. Estados: aprovado, reprovado, não executado, bloqueado, manual pendente.
Revisão pedagógica, usabilidade e compatibilidade iOS nunca decorrem apenas de typecheck.

## Comandos reais

npm run test:coverage executa Jest, com meta de 80% para o domínio atual de onboarding. npm run test:database cobre SQL e migrações via node:sqlite, fora da porcentagem Jest. npm run test:tools cobre importação/preservação e falha do pipeline de áudio em diretório temporário.
O workflow roda npm ci, formato, lint, tipos, conteúdo, áudio de desenvolvimento e esses testes. O gate de release separadamente exige arquivos aprovados, e falha no estado atual.
VS Code não tinha controlador de testes registrado; os testes foram executados pelos comandos do repositório.
