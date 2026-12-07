# Segurança

Modelo inicial: proteger integridade do progresso, privacidade do perfil e cadeia de fornecimento.
Ameaças: SQL malformado, recursos de conteúdo inválidos, perda em atualização, aparelho compartilhado, backup do sistema, dependência comprometida e segredo acidentalmente versionado.
Mitigações previstas: consultas parametrizadas, schemas em runtime, transações/migrações testadas, permissões mínimas, logs sem identificação, revisão de dependências e CI com contents:read.
Sem backend, analytics, microfone ou localização no MVP. Não há chaves necessárias no app. Variáveis públicas Expo não guardam segredos.
SQLite local não implica criptografia ou proteção contra pessoa com aparelho desbloqueado/root. Avaliar regras de backup e exclusão sem prometer apagar cópias externas.
Não expor detalhes sensíveis em feedback de erro. Falhas devem ser recuperáveis e registradas minimamente em desenvolvimento.
Estado: análise de planejamento; sem auditoria, teste de invasão ou conformidade jurídica declarada.
