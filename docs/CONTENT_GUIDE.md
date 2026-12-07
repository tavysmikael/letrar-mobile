# Conteúdo estruturado

Fase 1 implementa schema Zod de instruções e manifesto de áudio, com IDs/papéis/objetivos e validação. Lições pedagógicas, respostas, opções e grafos de pré-requisitos só entram na Fase 2; a lista abaixo descreve evolução, não código existente.
Entidades evolutivas: curso, módulo, unidade, lição, habilidade e exercício. Usar IDs estáveis, objetivos explícitos, pré-requisitos, dificuldade, versão e estado draft/reviewed/approved.
Exercício deve declarar habilidade, tipo, alternativas, chave de resposta, dica, feedback, estímulo e referências de áudio/visual separadas semanticamente.
Validador deve detectar IDs duplicados, referências ausentes, respostas fora das opções, recursos faltantes, ciclos e pré-requisitos inconsistentes, objetivo ausente e incompatibilidade tipo/habilidade.
Não inferir progresso pela posição em array. Alterações semânticas exigem versão e estratégia de preservação do histórico.
Somente conteúdo aprovado pode entrar na distribuição de produção. Test fixtures não são aulas finais. Revisão deve registrar profissional, data, objetivo, pronúncia e adequação EJA.
