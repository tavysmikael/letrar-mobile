# Evidências da Fase 1

Data: 2026-12-06. Ambiente: macOS arm64, Node 24.20.0, npm 11.19.0. Base Git dce030c; branch chore/project-foundation. Código e documentação assistidos por IA.

## Resultados

Sequência final executada após npm ci:

- npm run format:check: aprovado.
- npm run lint: aprovado sem avisos.
- npm run typecheck: aprovado.
- npm run test:coverage: 7 suítes, 29 testes aprovados. Relatório global Jest: 43,95% de linhas e 46,92% de branches; domínio de onboarding: 100%/100%.
- npm run test:database: 5 testes aprovados.
- npm run test:tools: 1 teste integrado aprovado.
- npm run content:validate e check de áudio de desenvolvimento: aprovados, com seis recursos ausentes declarados.
- Links relativos: 35 arquivos Markdown, 38 links locais, zero quebrados. git diff --cached --check passou antes dos commits.
- Introspecção da configuração nativa: sem pedido de microfone iOS e sem permissões Android ativas de gravação, armazenamento, sobreposição ou vibração. Restaram INTERNET (desenvolvimento) e MODIFY_AUDIO_SETTINGS. Backup Android e atualizações remotas desativados. Manifesto final de APK/IPA ainda não inspecionado.

Resultados adicionais:

- Cinco testes SQLite real do Node aprovados, incluindo disco e reabertura; não validam o módulo nativo Expo.
- Um teste integrado do pipeline aprovado; suas amostras temporárias não são conteúdo do app.
- Domínio atual de onboarding com 100% de linhas/branches no Jest. Trata-se de uma pequena máquina de estados, não cobertura de todo o produto.
- Relatório Jest inclui arquivos de UI/infraestrutura ainda sem cobertura automatizada. A execução Node de SQLite/pipeline não compõe essa porcentagem.
- Bundles Hermes Android/iOS gerados; nenhum APK/IPA.
- Expo Doctor 20/20; compatibilidade de pacotes sem divergência.
- Release check rejeitou as seis gravações ausentes conforme projetado.
- Auditoria de dependências: 22 avisos moderados, zero altos/críticos. Revisão antes da distribuição permanece aberta.

## Falhas encontradas e corrigidas

A configuração Expo precisou usar JSON para marca compartilhada, pois imports transitivos de TypeScript não eram resolvidos pelo carregador da configuração.
O prepare do Husky foi ativado somente após a instalação da ferramenta.
React DOM foi fixado em 19.3.0 para satisfazer peers do Router sem misturar patches incompatíveis de React.
Expo Doctor detectou expo-asset ausente; dependência/plugin adicionados.
O mock oficial de safe-area precisou ser carregado no factory do Jest para evitar inicialização antes do import.
Essas falhas não foram ocultadas com force, exclusão de testes ou desativação de lint.

## Verificação nativa pendente

Instalar development build em dispositivo disponível; disponibilizar gravações reais importadas.
Depois: abrir instalação limpa em modo avião, concluir onboarding por áudio, selecionar símbolo, mudar preferência, fechar/reabrir e verificar retomada. Repetir com interrupção, segundo plano e falha de gravação. Avaliar TalkBack/VoiceOver e fontes ampliadas.
Não foram feitos testes com pessoas, medições de desempenho, verificação de autonomia sem leitura ou avaliação jurídica/pedagógica.

## Diagnóstico de ambiente

Xcode command-line tools disponível, mas simctl ausente; adb não encontrado. gh não autenticado; Git push tem mecanismo de autenticação separado. Sem instalação de toolchains ou contratação de serviço.

## Commits de código

- 9d4118f — runtime Expo e qualidade.
- 88d7575 — áudio, conteúdo e pipeline.
- a77bb64 — onboarding, perfil SQLite e componentes.

Os hooks de lint-staged e commitlint executaram com sucesso nos três commits. A configuração foi consultada na documentação oficial de EAS/GitHub Actions; nenhum job remoto é apresentado como aprovado sem observação do resultado.

Revisão final: o perfil novo passou a iniciar com orientação automática ativada, sem alterar preferências existentes ou migrações publicadas. O teste de reabertura verifica que desativá-la permanece salvo. Primeiro envio da branch concluído em 3bad304; a correção de orientação é registrada em commit adicional.

## Continuação — 2026-12-07

Base 4ca89fb; branch fix/audio-bundle-validation. O teste de regressão demonstrou que o validador rejeitava o registro após o Prettier trocar aspas. A busca por texto também não verificava a ligação entre a chave e o arquivo.
Correção: análise sintática TypeScript sem importar/executar o registro; validação de chaves e require literais contra o manifesto. Rejeita caminhos trocados, duplicações, recursos extras, código dinâmico e referências apenas em comentários.
Verificações executadas: oito testes de ferramentas aprovados (sete novos e o cenário integrado ampliado), typecheck e lint sem avisos. O teste integrado confirma falha por falta de revisão e por referências incorretas; o caso de aprovação usa exclusivamente metadados/amostras artificiais em pasta temporária, nunca gravações do app.
O check de desenvolvimento continua informando seis gravações ausentes. Ferramentas nativas e gh continuam indisponíveis/não autenticados. Não houve teste físico ou aprovação humana de áudio.
O [roteiro nativo](NATIVE_VALIDATION.md) documenta a exploração com Expo Go e a aceitação separada em build própria, sem marcar casos planejados como executados.

## Preparação do Android — 2026-12-07

O responsável informou ter Android físico; modelo e versão ainda pendentes. Servidor Metro iniciado com npm start -- --go --lan e endereço local emitido. Isso não comprova conexão ou abertura no aparelho; aguardar retorno do responsável.
O iniciador de tarefas do editor retornou No invocation context; o servidor foi iniciado pelo terminal e mantido ativo para o teste.
O Expo atualizou o include do tsconfig e removeu expo-env.d.ts, antes declarado manualmente. A alteração automática foi revisada; não houve mudança de regras de domínio ou persistência.
