# 0004 — Conteúdo versionado e evidências de qualidade

## Status

Aceita como direção de planejamento em 2026-12-06. Implementação somente na fase autorizada; compatibilidade revalidada antes de instalar.

## Contexto

Conteúdo adulto em português precisa revisão; código compilado não comprova aprendizagem ou acesso.

## Problema

Como permitir evolução de lições sem quebrar histórico e evitar distribuição de material não validado?

## Alternativas consideradas

Conteúdo embutido nas telas; JSON sem validação; dados estruturados com IDs estáveis, schema e estados de revisão.

## Decisão

Conteúdo separado, tipado e validado por schema, com IDs estáveis e versões; draft/reviewed/approved. Validação de referências, respostas e recursos no CI. Testes puros de domínio, componentes, integração SQLite e evidências manuais por plataforma.

## Justificativa

Revisão rastreável e falhas antecipadas reduzem risco de recursos ausentes e progresso associado à posição de arrays.

## Consequências

Necessário planejar migração de conteúdo e preservar IDs históricos. Cobertura mínima do domínio é meta de 80% linhas/branches quando implementado, não resultado atual.

## Trade-offs

Trabalho editorial adicional e validação humana sem substituição por testes automatizados. Não criar CMS ou backend para resolver gestão inicial.
