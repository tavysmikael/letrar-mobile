# Desempenho — metas, não resultados

Referência desejada: Android físico de entrada com aproximadamente 2 GB de RAM, modelo ainda não selecionado.
Metas iniciais: cold start até aproximadamente 3 s; APK preferencialmente menor que 80 MB com áudios; resposta visual imediata e áudio sem atraso perceptível.
Na Fase 2 definir protocolo de latência com limiares medidos de interação/áudio, memória e duração de bateria conforme aparelho, sem inventar orçamento de RAM antes da medição.
Registrar modelo, SO, commit, build (debug/preview/release), instalação limpa, condição offline, método, amostras e resultados. Comparar builds equivalentes.
Monitorar tamanho de áudios, liberação do player e renderizações. Aplicar lazy loading e virtualização somente quando evidência justificar.
Nenhuma medição executada. Não comparar Expo Go/debug a build de produção como equivalentes.
