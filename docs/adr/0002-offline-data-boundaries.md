# 0002 — Monólito modular offline com SQLite

## Status

Aceita como direção de planejamento em 2026-12-06. Implementação somente na fase autorizada; compatibilidade revalidada antes de instalar.

## Contexto

Primeiro acesso deve funcionar em modo avião sem cadastro. O progresso precisa sobreviver a interrupções e atualizações.

## Problema

Como manter regras testáveis e dados consistentes sem criar infraestrutura especulativa?

## Alternativas consideradas

Backend e sincronização obrigatória; armazenamento chave-valor; SQLite com ou sem ORM; arquitetura distribuída.

## Decisão

Monólito modular com apresentação, aplicação, domínio puro e infraestrutura. expo-sqlite como fonte persistente, repositórios nos limites necessários, SQL parametrizado, transações e migrações versionadas; sem ORM complexo e sem backend no MVP.

## Justificativa

Transações e modelo relacional suportam histórico e migrações. Domínio puro permite testes determinísticos e evita regras de aprendizagem em telas.

## Consequências

Perda do aparelho pode perder progresso; backup remoto não existe. Tratar idempotência, falhas e política de backup do sistema. Criar tabelas conforme fase, não todo o modelo antecipadamente.

## Trade-offs

Ausência de sincronização reduz custo/coleta, mas não atende continuidade entre aparelhos. Fronteiras permitem avaliar evolução sem implementá-la agora.
