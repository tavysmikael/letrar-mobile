# Roteiro de validação nativa — Fase 1

Estado: **execução pendente**. Em 2026-12-07 o responsável informou possuir um Android físico. Modelo, versão do sistema e resultados ainda precisam ser informados. Este roteiro distingue exploração em desenvolvimento de aceitação offline após instalação.

## 1. Explorar a interface em desenvolvimento

Com Node/npm compatíveis e dependências instaladas:

```sh
npm start -- --go
```

O argumento --go foi conferido na ajuda do Expo CLI instalado. Use uma versão do Expo Go compatível com o SDK 58 e siga o QR/endereço mostrado pelo terminal. O computador e o aparelho precisam conseguir se conectar pela rede local.
Como expo-dev-client está instalado, npm start sem --go pode direcionar para um development build que ainda não foi produzido.
Não usar túnel ou serviço pago como requisito. Se a rede impedir conexão, registrar o erro e ajustar a conectividade local.

Verificar sem declarar aceitação final:

- As boas-vindas abrem e os botões são grandes, legíveis e alcançáveis.
- Cada ação essencial apresenta áudio ou a pendência explícita de gravação. Os seis arquivos ainda estão ausentes.
- Escolher um símbolo, concluir os três passos e abrir as preferências.
- Desativar orientação automática, fechar e reabrir a experiência no mesmo ambiente; verificar símbolo/preferência/etapa.
- Rever as boas-vindas e confirmar que as preferências não se perdem.
- Ampliar fonte e usar TalkBack/VoiceOver. Conferir ordem de foco, papel de rádio/switch, nomes, seleção e ausência de corte.

Registrar como teste em Expo Go, caso usado. Isso não verifica identificadores, permissões nem comportamento de um binário próprio.

## 2. Preparar aceitação offline

Pré-condições ainda pendentes:

1. Importar as seis gravações com origem/licença reais e revisão humana. Ver [guia de áudio](../tools/audio/README.md).
2. Executar npm run release:check com sucesso, sem editar o gate para contornar recursos ausentes.
3. Ter toolchain/aparelho e build própria com JavaScript, conteúdo e WAV empacotados. As exportações Hermes atuais não são APK/IPA.
4. Registrar plataforma, modelo, SO, commit, versão, tipo de build e método de instalação. Sem nome, conta ou identificador pessoal do participante.

A execução deve respeitar o escopo e os limites registrados em [AGENTS.md](../AGENTS.md).

## 3. Executar em build própria

| Caso                    | Procedimento                                                                 | Resultado esperado                                               | Estado        |
| ----------------------- | ---------------------------------------------------------------------------- | ---------------------------------------------------------------- | ------------- |
| Primeiro acesso offline | Em instalação limpa de teste, ativar modo avião antes da primeira abertura   | Onboarding e instruções abrem sem Metro/download                 | Não executado |
| Persistência            | Escolher símbolo, avançar, alterar preferência, fechar e reabrir sem conexão | Etapa, símbolo e preferência preservados                         | Não executado |
| Repetição               | Repetir orientação e tocar em outra durante reprodução                       | Uma narração por vez, sem resposta incorreta ou sobreposição     | Não executado |
| Interrupção             | Enviar app ao fundo, desconectar fone e simular chamada                      | Comportamento previsível; repetir manualmente sem travar         | Não executado |
| Leitor de tela          | Repetir fluxo com TalkBack/VoiceOver                                         | Rótulos e foco coerentes; sem autoplay concorrente               | Não executado |
| Fonte ampliada          | Usar configuração máxima suportada e telas menores                           | Texto não cortado e ações alcançáveis por rolagem                | Não executado |
| Falha de persistência   | Usar ambiente de teste controlado para simular falha                         | Feedback recuperável; não afirmar escolha salva nem apagar dados | Não executado |

Usar instalação limpa apenas em ambiente de teste sem progresso real. Não excluir dados existentes para simular sucesso.
Para cada caso, registrar aprovado/reprovado/bloqueado, condições e evidência observada. Não marcar aprovação por inferência a partir de testes desktop.

## Registro de execução

- Data/plataforma/modelo/SO:
- Commit/build/método de instalação:
- Caso e passos executados:
- Resultado observado:
- Evidência sem dados pessoais:
- Limitação ou próximo ajuste:

Este formulário não constitui execução de teste. A Fase 1 permanece aberta até as evidências Android/iOS e de áudio serem obtidas.
