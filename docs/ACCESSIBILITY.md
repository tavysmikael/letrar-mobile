# Acessibilidade desde a fundação

Referências a consultar na implementação: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Android](https://developer.android.com/guide/topics/ui/accessibility), [Apple](https://developer.apple.com/accessibility/).
Há componentes e onboarding implementados; nenhuma declaração de conformidade ou teste humano/nativo foi feito.

Critérios: alvos preferenciais ≥64 unidades lógicas; contraste mínimo de referência 4,5:1 texto comum, 3:1 texto grande/elementos não textuais aplicáveis; foco visível e ordem lógica; labels/roles/hints; texto ampliado sem corte; áreas seguras e orientação previsível.
Ícone mais orientação sonora e visual; áudio não pode ser o único canal. Alternativa por toque para arrastar. Feedback sem depender de cor. Movimento reduzido e háptica opcional.
Teste manual: TalkBack, VoiceOver, fonte máxima, leitor de tela com áudio, baixa visão, uso com uma mão e interrupção de sessão.
Registrar separadamente: implementado, verificado automaticamente, testado manualmente e validado com usuários. Automação não comprova autonomia de uma pessoa não alfabetizada.

Direção visual implementada em tokens: verde-petróleo #145B53, azul profundo #17354A, fundo #F7F5EF e texto #172C34. Testes automatizados cobrem cinco combinações de texto/fundo usadas na interface com razão mínima 4,5:1. Não equivalem à avaliação de todos os estados nem de conformidade integral. Fontes do sistema; revisar formas a/g antes do ensino.
O primeiro perfil inicia com orientação automática ativada; a preferência pode ser desativada e fica preservada após reabertura. Autoplay consulta o estado do leitor de tela e permanece manual quando a consulta falha, com feedback visível. Navegação sem animação obrigatória; sem háptica nesta etapa. Testes RNTL verificam roles, seleção de símbolo, ação desabilitada e comportamento de orientação.
