# Ambiente e desenvolvimento

## Runtime fixado

Node 24.20.0 (.nvmrc), npm 11 e um package-lock.json. O template oficial blank-typescript@sdk-58 foi baixado em pasta temporária, sem copiar suas telas, imagens ou licença para o código do projeto.
Expo 58.1.1, React Native 0.88.1, React 19.3.0, TypeScript 6.0.3 e módulos resolvidos com expo install. React DOM 19.3.0 está fixado para satisfazer peers do Router; web não é plataforma do produto.
Fontes consultadas: [matriz Expo](https://docs.expo.dev/versions/latest/), [Router](https://docs.expo.dev/router/installation/), [testes](https://docs.expo.dev/develop/unit-testing/), [áudio](https://docs.expo.dev/versions/latest/sdk/audio/), [SQLite](https://docs.expo.dev/versions/latest/sdk/sqlite/).
Compatibilidade de instalação/Doctor/bundling foi verificada; suporte em aparelhos não decorre desses checks.

## Instalar e executar

```sh
npm ci
npm start
npm run android
npm run ios
```

Os dois últimos comandos pedem dispositivo/emulador disponível; não instalam toolchains. Metro depende de rede local durante desenvolvimento. Development build requer configuração de ferramentas/conta e não foi produzido aqui.
Não há serviço remoto ou variável de ambiente obrigatória.

## Verificações

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test:coverage
npm run test:database
npm run test:tools
npm run content:validate
node tools/audio/pipeline.ts check
npx expo install --check
npx expo-doctor
```

SQLite e ferramentas usam Node nativo, sem tsx. O Node informa MODULE_TYPELESS_PACKAGE_JSON ao detectar ESM em scripts .ts de um projeto Expo com configurações CommonJS; aviso conhecido, não erro.
O teste SQLite usa node:sqlite no computador, não o módulo expo-sqlite do aparelho.
Husky é instalado por prepare. Pre-commit usa lint-staged; commit-msg usa Conventional Commits. CI usa npm ci e os mesmos checks. Código deve passar sem warnings de lint.

## Diagnóstico real em 2026-12-06

macOS 27.2.1 arm64. Git 2.53.0 e gh 2.106.0 fora do sandbox. O terminal restrito encontra um stub /usr/bin/git inválido; fora dele, Git funciona.
gh está sem autenticação; Git push funciona por mecanismo separado. Não divulgar credenciais para tentar corrigir.
Xcode-select aponta para CommandLineTools e xcrun simctl não existe; sem simulador iOS. adb/watchman não foram encontrados. Não foram instalados Android Studio, SDK ou Xcode.
Windows 11 permanece ambiente desejado pelo responsável, sem validação nesta sessão. No Windows, usar PowerShell, Node/Git, Android Studio/SDK/JDK e emulador/aparelho. Simulador iOS exige macOS/Xcode compatível.

## Builds e distribuição

Perfis EAS development/preview/production estão preparados, mas nenhum projeto remoto EAS foi criado e nenhuma build foi solicitada. Identificadores com.tavysmikael.letrar são provisórios, sujeitos a confirmação antes de publicar.
O hook eas-build-post-install bloqueia preview/production enquanto faltar conteúdo/áudio aprovado. Development permite pendências identificadas.
Bundles locais: npx expo export --platform android --platform ios --output-dir dist. Não são APK/IPA nem evidência de execução nativa.
