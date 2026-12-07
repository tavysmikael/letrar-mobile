# 0001 — Stack mobile e npm

## Status

Aceita como direção de planejamento em 2026-12-06. Implementação somente na fase autorizada; compatibilidade revalidada antes de instalar.

## Contexto

O produto precisa atender Android/iOS com custo baixo e código compartilhado. Não há implementação existente.

## Problema

Como iniciar sem divergência entre versões nativas e reduzir manutenção?

## Alternativas consideradas

Flutter; React Native sem Expo; React Native com Expo. npm, pnpm e Yarn para pacotes.

## Decisão

Adotar React Native/Expo, Router, TypeScript strict e npm com lockfile único. Candidato documental atual: SDK 58 e versões da matriz oficial, a revalidar antes de instalar. Usar jest-expo/RNTL, ESLint/Prettier e Zod compatíveis; estado local inicialmente.

## Justificativa

Expo oferece integração oficial de áudio/SQLite e reduz configuração nativa. npm acompanha Node e permite npm ci, reduzindo ferramentas adicionais.

## Consequências

Dependência do ciclo de SDK e suporte mínimo de SO; builds nativas ainda exigem toolchain. Expo Go não comprova funcionamento de distribuição offline. Nenhum pacote instalado na Fase 0.

## Trade-offs

Menos liberdade nativa inicial em troca de manutenção simples; revisar decisão se requisito concreto não for atendido.
