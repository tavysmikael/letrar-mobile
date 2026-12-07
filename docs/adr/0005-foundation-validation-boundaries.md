# 0005 — Separar validação técnica de aceitação offline

## Status

Aceita na Fase 1 em 2026-12-06.

## Contexto

O ambiente tem Node e Git, mas não simulador iOS/adb utilizável. Nenhuma gravação licenciada e revisada foi fornecida.

## Problema

Como implementar e verificar a fundação sem declarar um onboarding independente que ainda não possui áudio?

## Alternativas consideradas

Usar TTS do aparelho como dependência obrigatória; empacotar gravações sintéticas sem revisão/licença; parar toda implementação; permitir desenvolvimento identificado e bloquear distribuição.

## Decisão

Implementar fundação e testes locais, com mensagens explícitas de áudio ausente. O pipeline aceita gravações reais e provedores configuráveis, sem provedor pago padrão. Gate de preview/production exige todos os recursos aprovados.
Testes de SQLite usam banco real do Node com adaptador mínimo, executando as mesmas consultas/migrações; validação expo-sqlite nativa fica separada. Exportações Hermes verificam bundling, não execução nativa.

## Justificativa

Permite trabalho reversível verificável dentro da fase autorizada e mantém visíveis as lacunas de autonomia, pronúncia e dispositivo.

## Consequências

Fase 1 permanece aberta. É preciso importar seis gravações, revisar e testar instalação limpa em modo avião, persistência, interrupções e acessibilidade em Android/iOS.
Configuração de CI é entregue sem afirmar execução remota até haver evidência. Gravações temporárias dos testes nunca são conteúdo distribuído.

## Trade-offs

O desenvolvimento pode avançar com texto e símbolos, mas isso não satisfaz o usuário final que não lê. Não há substituição de validação humana por cobertura ou compilação.
