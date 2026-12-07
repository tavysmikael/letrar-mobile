# Estratégia de testes

Nenhum teste do app existe ou foi executado na Fase 0.

- Unitários: avaliação, progressão, revisão com relógio injetado, domínio, dinheiro em centavos e validação. Meta 80% linhas/branches do domínio quando houver regras; qualidade dos cenários prevalece.
- Componentes: interações, estados, erros, labels e opções com RNTL/jest-expo compatíveis com SDK.
- Integração: SQLite real, migrações a partir de versão anterior, rollback, repos, retomada/idempotência e carregamento de recursos.
- E2E: avaliar Maestro após toolchain; onboarding → perfil → lição → feedback → fechar/reabrir → progresso. Não aceitar mocks de SQLite como evidência de persistência real.
- Manuais: instalação limpa em modo avião (sem download inicial), background, chamadas/interrupções, perda de fone, baixo armazenamento, encerramento abrupto, fontes ampliadas, TalkBack/VoiceOver e exclusão de dados.

Fase 1 testa perfil e onboarding; Fase 2 amplia fluxo de lição. CI executará checks de formato, lint, tipos, testes e conteúdo; cobertura só após código real.
Cada evidência deve incluir commit, comando, resultado, data, plataforma/aparelho e limitações. Estados: aprovado, reprovado, não executado, bloqueado, manual pendente.
Revisão pedagógica, usabilidade e compatibilidade iOS nunca decorrem apenas de typecheck.
