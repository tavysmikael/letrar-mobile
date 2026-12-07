# 0003 — Áudio local revisado e separado por função

## Status

Aceita como direção de planejamento em 2026-12-06. Implementação somente na fase autorizada; compatibilidade revalidada antes de instalar.

## Contexto

Pessoas podem não ler instruções; TTS local pode faltar ou pronunciar nome de letra no lugar de fonema.

## Problema

Como garantir instruções essenciais offline e integridade da avaliação?

## Alternativas consideradas

TTS obrigatório; download no primeiro uso; gravações empacotadas; geração prévia com revisão humana.

## Decisão

Empacotar áudio revisado e licenciado; priorizar gravações humanas, aceitar síntese pré-gerada revisada. Manifesto com papéis distintos de instrução/pergunta/dica/resposta/feedback. Um gerenciador controla concorrência, erros e ciclo de vida.

## Justificativa

Retira dependência de rede/voz instalada e permite verificar pronúncia e pistas indevidas antes de distribuir.

## Consequências

Tamanho do binário e trabalho editorial aumentam. Ausência de áudio revisado é bloqueio real, não motivo para fallback fictício. Provedor intercambiável no pipeline, sem serviço pago contratado.

## Trade-offs

Autonomia e confiabilidade offline em troca de atualização de assets via nova distribuição e investimento em revisão. TTS opcional só onde não comprometer atividade essencial.
