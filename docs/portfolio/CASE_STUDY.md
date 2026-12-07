# Letrar — estudo de caso em construção

## Contexto

Alfabetização de jovens e adultos brasileiros demanda respeito, orientação acessível e situações relevantes. Aparelhos simples e conectividade limitada motivam o requisito offline desde a instalação.

## Decisões iniciais

Monólito mobile evita backend e custo operacional desnecessário. SQLite suporta evolução transacional e histórico. Áudio empacotado evita depender de vozes TTS instaladas. Domínio independente facilita testes de regras sem aparelho.
Alternativas: backend obrigatório rejeitado por conectividade/privacidade; TTS como fonte principal rejeitado por pronúncia e disponibilidade; arquitetura distribuída rejeitada por complexidade desnecessária.
Detalhes e trade-offs nos ADRs.

## Processo e evidência real

Fase 0: inspeção do ambiente, fontes iniciais, requisitos rastreáveis, riscos e backlog.
Fase 1: fundação de onboarding/perfil, SQLite transacional, gerenciador/pipeline de áudio, testes e configuração CI. Reabertura e rollback foram verificados no SQLite real do Node; bundles Hermes Android/iOS gerados, sem execução nativa.
O gate de release detecta seis gravações ausentes. A fase não é apresentada como concluída para uso independente.
Não há medições de desempenho, testes com usuários ou resultados de aprendizagem. Veja [evidências](../PHASE_1_EVIDENCE.md).
Desenvolvimento assistido por IA com revisão e decisões transparentes. Não atribuir autoria exclusivamente humana.

## Próximas evidências

Acrescentar commits/builds verificáveis, persistência após reinício, modo avião desde instalação, avaliação manual de acessibilidade, medições em dispositivos e revisão pedagógica. Resultados planejados nunca devem aparecer como realizados.
