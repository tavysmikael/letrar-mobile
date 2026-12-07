# Arquitetura proposta

Estado: desenho aprovado como direção técnica da Fase 0; ainda não implementado.
Monólito modular mobile com fronteiras por responsabilidade. Sem backend ou monorepo.

## Camadas
- Apresentação: rotas finas em app/, telas nos módulos de src/features/, componentes em src/design-system/. Estado de interação local.
- Aplicação: coordena onboarding, perfil e sessões; depende de domínio e contratos necessários.
- Domínio: entidades e funções puras de avaliação, domínio e revisão. Sem React, Expo, SQL ou relógio global.
- Infraestrutura: implementa persistência, migrações, áudio e ciclo de vida em src/core/. Dependências concretas ligadas na composição.
- Conteúdo: recursos estruturados versionados em src/content/ e assets locais; validadores nas ferramentas.

Criar apenas diretórios usados pela fase. Evitar store global até haver necessidade; SQLite é fonte persistente de verdade. Interfaces só para limites substituíveis, como áudio e repositório.

## Persistência e fluxo
Fase 1: profiles, user_preferences e schema_migrations. Um perfil local por padrão, com ID independente de nome.
Fase 2: learning_sessions e exercise_attempts ligados a profile_id e IDs estáveis de conteúdo/habilidade; skill_progress é uma projeção atualizável.
Fase 3: review_schedule. Não criar tabelas futuras antecipadamente.
Carregar conteúdo validado → iniciar sessão → avaliar no domínio → transação registra tentativa/posição/progresso → atualizar interface depois da confirmação.
Não manter transação aberta durante áudio. Chave de idempotência por tentativa evita duplicações. Erro de gravação precisa feedback recuperável; não afirmar progresso salvo antes do commit.
Ativar integridade referencial por conexão, usar migrações incrementais e testes de upgrade. Revisão de conteúdo não deve invalidar IDs antigos; preservar histórico/versionamento.

## Dependências e recursos
Navegação não contém regra pedagógica. Um gerenciador de áudio interrompe reprodução anterior, libera recursos e trata segundo plano. Conteúdo essencial é empacotado, não baixado.
Marca, idioma e preferências ficam centralizados. Não há segredo ou serviço remoto necessário.

Veja [diagrama](diagrams/system.md), [ADRs](adr/0001-mobile-stack.md), [áudio](AUDIO_GUIDE.md) e [conteúdo](CONTENT_GUIDE.md).
