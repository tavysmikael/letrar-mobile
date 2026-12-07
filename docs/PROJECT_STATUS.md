# Estado do projeto

Atualizado em 2026-12-07. O responsável autorizou a Fase 1 em 2026-12-06 e solicitou sua continuação.

## Fase atual

Fase 1 — fundação implementada; critério de saída ainda bloqueado por gravações e validação nativa. Não iniciar Fase 2. Não há módulos de leitura, escrita, matemática ou backend.

## Implementado

- Expo SDK 58, Router, TypeScript strict e npm lockfile; marca e pt-BR centralizados.
- Design system mínimo com alvos de 64 unidades, rolagem, labels/roles, estados e contraste de combinações testado. Sem animação obrigatória.
- Onboarding welcome → practice → profile → ready; perfil por símbolo, preferências e retomada em SQLite.
- Migração incremental 001, SQL parametrizado, integridade referencial, transações e rollback.
- Gerenciador de áudio com reprodução única, cancelamento de solicitações antigas, liberação, erros e parada ao sair/segundo plano.
- Pipeline versionado: inventário, importação de WAV humano, provedor de geração configurável, manifesto/hash/licença/revisão e referências estáticas para empacotamento.
- ESLint, Prettier, Jest/RNTL, testes Node/SQLite, Husky/lint-staged/commitlint e workflow GitHub Actions.
- Perfis EAS e bloqueio de distribuição para gravações ausentes/não aprovadas; nenhum serviço remoto acionado.

## Evidências executadas

- npm run test:database: cinco testes aprovados com SQLite real do Node (reabertura, FK, schema futuro, rollback de migração/atualização e corrupção explícita).
- npm run test:tools: oito testes aprovados na continuação de 2026-12-07, incluindo pipeline com WAV temporário e sete cenários do registro estático. Nenhum áudio ou aprovação artificial de teste acompanha o app.
- Jest/RNTL: 29 testes em 7 suítes aprovados, além dos 5 testes SQLite e 1 do pipeline. Cobertura global Jest de linhas 43,95%; domínio atual 100%. Ver PHASE_1_EVIDENCE.md.
- npm ci, format:check, typecheck e lint aprovados sem erros/avisos de lint após correções.
- Introspecção nativa confirmou apenas INTERNET e MODIFY_AUDIO_SETTINGS como permissões Android ativas; microfone iOS ausente, backup Android e updates desativados. Binários nativos ainda não avaliados.
- npx expo install --check: dependências compatíveis.
- npx expo-doctor: 20/20 checks aprovados após adicionar expo-asset e seu plugin.
- Exportação Hermes Android e iOS concluída localmente. Não equivale a build nativa ou execução em dispositivo.
- npm run release:check: falhou conforme esperado listando as seis gravações ausentes.
- Diagnósticos do editor: nenhum erro encontrado na inspeção.
- npm audit: 22 avisos moderados em cadeias transitivas de Expo/Jest (glob/minimatch). Sem avisos altos/críticos na consulta. Não houve downgrade forçado para versões incompatíveis.

## Bloqueios e validações pendentes

1. Seis gravações reais, licenciadas e revisadas: onboarding-welcome/practice/profile/ready, settings-help e error-retry. Não há provedor de síntese configurado nem arquivo de áudio fake. Instruções reproduzíveis em tools/audio/README.md.
2. Instalação limpa em modo avião, reprodução real, chamadas/interrupções, reinício, TalkBack/VoiceOver, fontes máximas e Android/iOS físicos ainda não executados.
3. Sem simulador iOS (simctl ausente) e sem adb no PATH. Nenhuma instalação de toolchain foi feita.
4. Revisão EJA e aprofundamento da literatura brasileira antes de conteúdo pedagógico; ícones e linguagem ainda exigem usuários reais.
5. Revisão/atualização segura das dependências transitivas e licenças completas antes de distribuição.
6. MIT para código próprio e nome comercial continuam sem confirmação/verificação.

## Git

Continuação em 2026-12-07: branch fix/audio-bundle-validation, baseada em 4ca89fb. Correção do validador do registro Metro e roteiro nativo; sem avanço de fase.

Remote autorizado: https://github.com/tavysmikael/letrar-mobile.git.
Base da Fase 0: dce030c. Branch da Fase 1: chore/project-foundation.
Commits da implementação: 9d4118f (runtime/qualidade), 88d7575 (áudio/conteúdo) e a77bb64 (onboarding/SQLite). A documentação de entrega fica no commit seguinte.
Branch de entrega: chore/project-foundation, no remote autorizado. gh não autenticado impede PR por CLI. Sem merge, force-push, mudança de visibilidade ou publicação.

## Próximas tarefas

Na continuação, a regressão de formatação foi reproduzida e corrigida: o registro de áudio agora é validado pela sintaxe e pela associação exata ID/arquivo. npm run test:tools passou com oito testes; typecheck, lint e check de áudio de desenvolvimento também passaram. A indisponibilidade de simctl/adb e de login gh foi reconfirmada.
Roteiro nativo em NATIVE_VALIDATION.md. Em 2026-12-07 o responsável confirmou um Android físico. O servidor Expo Go foi iniciado em LAN; conexão e resultado no aparelho ainda não foram confirmados. Nenhum teste físico é declarado aprovado e nenhum áudio foi aprovado automaticamente.

Importar e revisar gravações, disponibilizar aparelho/toolchain e executar roteiro nativo. A fase permanece aberta até esses critérios. Aprovação de Fase 1 não autoriza Fase 2, serviços pagos ou publicação.
