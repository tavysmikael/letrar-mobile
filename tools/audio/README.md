# Áudio local — produzir, importar e revisar

Ainda faltam seis gravações. Não há provedor pago ou padrão configurado. Não use vozes instaladas no aparelho como substituto para áudio essencial empacotado.

## Listar o roteiro

```sh
npm run audio:inventory
```

O roteiro versionado está em [onboarding.json](../../src/content/onboarding.json). Grave cada instrução em pt-BR; preserve a distinção entre instrução, estímulo, dica e feedback. Não há fonema isolado nesta fase.
Exporte WAV PCM mono, 16 bits, 16/22,05/24/44,1/48 kHz, até 60 segundos. O parser verifica estrutura e duração; inteligibilidade, clipping, sotaque e pronúncia exigem escuta humana.

## Importar gravação

Copie [o exemplo de metadados](recording-metadata.example.json) para uma área de trabalho, preencha origem/licença reais e mantenha draft até revisão. Os textos REPLACE são rejeitados.
Obtenha permissão de redistribuição do locutor antes de importar; não inclua contratos com dados pessoais no repositório.

```sh
npm run audio:import -- onboarding-welcome /caminho/gravacao.wav /caminho/metadata.json
```

O importador cria assets/audio/onboarding-welcome.wav, adiciona checksum/hash da instrução ao manifesto e gera require estático no registro Metro. Não sobrescreve gravação existente. IDs com texto alterado pedem nova versão/revisão; gravações anteriores ficam preservadas.
Depois de escutar e verificar o arquivo real, o revisor altera review para status approved, reviewer (identificador público autorizado) e date (YYYY-MM-DD). Isso é uma declaração humana, não aprovação automática do programa. Não marque a si próprio como revisor se não houve avaliação.
O validador rejeita checksum alterado, texto desatualizado, duração divergente, IDs desconhecidos/duplicados, caminho inválido, arquivo ausente e falta de revisão.
O registro Metro é lido como sintaxe TypeScript, sem executar seu código. A validação compara cada ID ao require literal do arquivo correspondente, aceita formatação/aspas equivalentes e rejeita comentários usados como referência, IDs duplicados, entradas extras e expressões dinâmicas. As ferramentas usam o TypeScript já instalado como dependência de desenvolvimento; execute npm ci completo antes de usá-las.

## Provedor de síntese opcional

Um módulo local confiável pode exportar async generate(instruction), retornando Uint8Array de WAV PCM. A geração acontece apenas no computador de desenvolvimento; nenhum segredo vai para o app. Não executar provedor de terceiros sem inspecionar o código e os termos/custos.
Use metadados origin generated e review draft, com provider incluindo versão/configuração. O comando é:

```sh
node tools/audio/pipeline.ts generate onboarding-welcome /caminho/provider.mjs /caminho/metadata.json
```

Nenhum provedor externo foi contratado ou configurado. Gravações existentes de mesmo hash são preservadas; mudanças exigem versionamento explícito.

## Verificar

```sh
node tools/audio/pipeline.ts check
npm run audio:validate
npm run release:check
```

check valida arquivos presentes e permite ausentes em desenvolvimento. audio:validate/release:check exigem todos os arquivos aprovados. Preview/production em EAS executam o gate; nenhum build remoto foi solicitado.
Para distribuição local, execute release:check antes de gerar binário. Ainda é obrigatório testar o áudio e modo avião em Android e iOS.
