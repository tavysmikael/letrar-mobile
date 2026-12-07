# Estratégia de áudio

Camada e pipeline implementados na Fase 1; não há gravações distribuídas. Consulte [comandos reproduzíveis](../tools/audio/README.md). O gate de distribuição falha enquanto faltarem as seis instruções.

Essencial: gravações locais revisadas em pt-BR com pronúncia clara e ritmo confortável. Fonema isolado não pode ser substituído pelo nome da letra. TTS só é fallback opcional para palavras/instruções quando suporte local estiver comprovado; nunca requisito de atividade essencial.

## Modelo e pipeline

tools/audio/ deverá ler conteúdo estruturado, listar recursos por ID semântico estável e papel: instruction, question, hint, answer, feedback.
Manifesto: ID, caminho determinístico, hash do texto/configuração, locale, papel, provedor ou locutor, versão, origem/licença, duração, formato, checksum e revisão humana (status, revisor, data).
Fluxo: inventariar → importar gravação humana ou gerar com provedor explicitamente configurado → validar arquivo/metadados → revisão humana → empacotar. Sem provedor: emitir lista de faltantes e instruções, nunca arquivo fictício.
Não regenerar se hash/versão não mudou; gravação humana tem prioridade e não é sobrescrita. Não contratar APIs. Chaves ficam fora do app e Git.
Validação: caminho existente, conteúdo decodificável e não vazio, formato suportado Android/iOS, ID único, licença e revisão; ausência essencial impede build distribuível. Conteúdo draft pode existir apenas em desenvolvimento identificado.

## Runtime

Uma reprodução por vez; substituir anterior explicitamente. Repetir/parar e velocidade confortável sem distorcer fonemas; preferir gravação lenta dedicada onde necessário.
Parar/liberar ao sair, segundo plano ou interrupção; retomada por ação previsível. Tratar falha e permitir repetição.
Com leitor de tela, evitar autoplay concorrente e oferecer reprodução manual; testar com TalkBack/VoiceOver.
Separar instrução e estímulo de avaliação; nunca tocar resposta como orientação.

## Próxima produção

Gravar boas-vindas, demonstração de toque, seleção de perfil, repetir e feedback de erro. Registrar consentimento/licença do locutor, ambiente e revisão; testar volume, inteligibilidade, cortes e início em aparelhos.
