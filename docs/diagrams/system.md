# Desenho inicial — planejado, não implementado

```mermaid
flowchart TD
  Person[Pessoa aprendendo] --> UI[Apresentação acessível / Expo Router]
  UI --> App[Casos de uso]
  App --> Domain[Domínio TypeScript puro]
  App --> Repo[Contrato de persistência]
  Repo --> DB[(SQLite local)]
  App --> Audio[Gerenciador de áudio]
  Audio --> Assets[Áudios locais revisados]
  Content[Conteúdo estruturado empacotado] --> App
  Validator[Validação no desenvolvimento e CI] --> Content
  Validator --> Assets
```

SQLite guarda perfil, preferências e progresso. Conteúdo e áudios acompanham a instalação. Não existe caminho obrigatório para rede. Contratos pertencem à camada consumidora; infraestrutura implementa esses contratos.
