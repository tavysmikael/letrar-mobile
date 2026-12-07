# Letrar

Aprender a ler. Transformar caminhos.

Aplicativo de alfabetização para jovens e adultos brasileiros, com foco em autonomia, respeito e uso offline. Android e iOS compartilham a base em React Native/Expo. Sem conta, anúncios, backend ou telemetria.

**Fase 1: base implementada, com aceitação pendente de áudios e validação em dispositivos.** Ainda não há aulas de leitura. As seis gravações necessárias estão ausentes; a interface de desenvolvimento informa a pendência e o check de distribuição bloqueia a entrega.

## O que já existe

Onboarding em três passos, perfil por símbolo, preferências e retomada local via SQLite. Componentes com alvos grandes, labels e feedback. Player centralizado com controle de concorrência e pipeline de áudio. Testes, hooks e configuração de CI.

## Executar

Use Node 24.20.0 e npm 11.

```sh
npm ci
npm start
```

Abra com Expo Go compatível ou development build, conforme seu dispositivo. O acesso ao Metro é apenas desenvolvimento; não comprova funcionamento em modo avião após instalação. Veja [ambiente](docs/DEVELOPMENT.md).

## Verificar

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run test:database
npm run test:tools
npm run content:validate
npm run audio:inventory
```

O comando `npm run release:check` deve falhar enquanto faltarem gravações reais licenciadas e revisadas. Veja [como importar áudio](tools/audio/README.md).

## Documentação

[Produto/MVP](docs/PRODUCT.md) · [Arquitetura](docs/ARCHITECTURE.md) · [Pedagogia](docs/PEDAGOGY.md) · [Roadmap](docs/ROADMAP.md) · [Backlog](docs/BACKLOG.md) · [Estado e evidências](docs/PROJECT_STATUS.md).

Não há APK/IPA, validação com usuários ou resultados pedagógicos. Nenhuma publicação/contratação foi feita. Desenvolvimento assistido por IA, com decisões transparentes. A licença MIT para código próprio depende de confirmação; nome comercial não verificado. [Recursos de terceiros](THIRD_PARTY_NOTICES.md) têm revisão separada.
