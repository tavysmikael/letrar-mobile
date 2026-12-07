# Ambiente e desenvolvimento

## Diagnóstico em 2026-12-06
Sessão em macOS 27.2.1 / Darwin arm64, embora o prompt descreva Windows 11 como ambiente principal.
Node v24.20.0; npm 11.19.0; Git 2.53.0 em /opt/homebrew/bin/git; GitHub CLI 2.106.0. No terminal restrito, Git resolve o stub /usr/bin/git e falha por developer path; fora dessa restrição, Git funciona.
gh auth status informa ausência de login. Integração de conta no VS Code não implica login no gh.
adb e watchman não foram encontrados no PATH inspecionado; Android Studio, SDK, JDK utilizável, Xcode completo e aparelhos não foram validados. Não há teste Windows/Android/iOS.

## Stack candidata verificada documentalmente
A [referência oficial Expo](https://docs.expo.dev/versions/latest/) consultada apresentou SDK 58, React Native 0.88, React 19.3.0 e Node mínimo 22.13.x. Node local supera o mínimo; execução conjunta ainda não testada.
A mesma matriz informa Android 7+ e iOS 16.4+; suporte do produto deve considerar a exclusão de aparelhos iOS antigos antes da escolha final.
[expo-audio](https://docs.expo.dev/versions/latest/sdk/audio/) e [expo-sqlite](https://docs.expo.dev/versions/latest/sdk/sqlite/) documentam Android/iOS.
Páginas latest mudam: revalidar release estável, template, versões e requisitos nativos no início da Fase 1. Não instalar React/React Native separadamente fora da matriz do SDK.
Usar npm e um lockfile. Resolver módulos nativos via npx expo install; verificar npx expo install --check e npx expo-doctor após inicializar. Esses comandos ainda não foram executados.

## Preparação da Fase 1
Preservar documentação ao integrar scaffold; evitar gerar em diretório não vazio. Fixar runtime/gerenciador e versões resolvidas em arquivos versionados.
No Windows: PowerShell, Node LTS compatível, Git, Android Studio/SDK/JDK e dispositivo/emulador. iOS requer host macOS/Xcode compatível ou build remoto autorizado; Windows não oferece simulador iOS local.
No macOS: validar Xcode e SDK antes de builds; não instalar ferramentas de sistema automaticamente.
Autenticar gh apenas se necessário para PR; não colar token em chat ou arquivos.
Não existem comandos npm do projeto ainda. Ver [plano da Fase 1](PHASE_1_PLAN.md) para scripts a introduzir.
