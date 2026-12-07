# Plano detalhado da Fase 1

Estado: autorizado pelo responsável em 2026-12-06. Fundação implementada; critério de saída ainda pendente de gravações revisadas e execução nativa. Ver [evidências](PHASE_1_EVIDENCE.md).

## Ordem de execução

1. F1-00: confirmar SDK estável e matriz oficial, Node LTS e suporte Android/iOS. Revalidar fontes de DEVELOPMENT.md; fixar versões resolvidas. Revisar manutenção/licenças. Verificar dispositivos disponíveis e autenticação para PR.
2. F1-01: criar scaffold Expo com Router em pasta temporária e integrar sem sobrescrever documentos. Ativar strict; centralizar marca/i18n; usar npm e um package-lock.json.
3. F1-02: introduzir ESLint/Prettier, jest-expo e RNTL compatíveis; Husky/lint-staged/commitlint; CI com npm ci, formato, lint, tipos e testes. Acrescentar content:validate quando existir validador. Nenhum workflow de build remoto automático.
4. F1-03: implementar tokens e componentes usados no onboarding: ScreenContainer, Button, AudioButton, FeedbackPanel e estado de erro. Verificar contraste, alvos, foco e ampliação.
5. F1-04: migration 001 com perfil, preferências e versionamento. Testar criação, reabertura, migração e falha transacional em SQLite real quando disponível.
6. F1-05: schema mínimo de instruções e manifesto; pipeline que inventaria, detecta ausência, valida hash/metadados e aceita gravação humana. Implementar reprodução única, repetir/parar, liberação e política de interrupção. Não simular áudio ausente.
7. F1-06: onboarding por áudio, demonstração de toque e perfil por ícone, sem formulário. Salvar avanço e preferências; tratar falhas sem bloquear em tela vazia.
8. F1-07: configurar perfis EAS development/preview/production sem disparar serviço; gerar build local quando toolchain permitir. Verificar instalação limpa offline, reinício, background, áudio, TalkBack/VoiceOver e registrar evidências. Atualizar docs, commit/push e relatório antes de solicitar Fase 2.

## Contratos de qualidade

Scripts previstos, a criar e verificar: npm start, npm run format:check, npm run lint, npm run typecheck, npm test, npm run test:coverage, npm run content:validate.
CI: checkout, Node fixado, npm ci e checks; permissões contents:read. Sem segredos no cliente.
Não declarar Fase 1 concluída apenas com testes mockados: áudio real empacotado e persistência precisam de execução em build.

## Dependências humanas e limites

Áudios de onboarding precisam ser produzidos/licenciados e revisados. Sem isso, registrar bloqueio; TTS do aparelho não satisfaz primeiro uso offline.
Aprovação da Fase 1 não aprova serviços pagos, publicação nem Fase 2.
Licença MIT continua pendente e pode ser decidida separadamente.
