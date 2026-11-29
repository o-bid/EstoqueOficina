# RealEstoque — Etapa 1: fundação profissional

## Escopo entregue nesta etapa

- Definição da arquitetura modular para gestão de oficina.
- Perfis iniciais: ADMIN, GERENTE, ESTOQUISTA, MECANICO, ATENDENTE e USER.
- Endpoints operacionais de `/produtos/**` e `/api/**` protegidos por autenticação.
- CORS centralizado na configuração do Spring Security, com origens configuráveis.
- Remoção de origens CORS `*` declaradas diretamente nos controllers.
- Cadastro público limitado ao perfil `USER`, validação básica e bloqueio de nome de usuário duplicado.
- Chave JWT retirada do código-fonte e carregada por `JWT_SECRET`.
- Remoção de logs de token/identidade e `System.out` do filtro JWT.
- Correção do banco configurado no Docker Compose para usar o mesmo nome em `MYSQL_DATABASE` e JDBC.
- Criação do frontend Angular standalone com layout inicial, dashboard e rota de estoque.
- Nginx configurado para servir Angular e encaminhar chamadas para a API.

## O que ainda não está pronto

Esta entrega é uma fundação, não um sistema pronto para produção. O CRUD Angular ainda não está conectado à API. Ainda não foi implementado isolamento multi-oficina (`oficina_id`), gestão administrativa de usuários, autorização fina por operação, migrações Flyway, refresh token, recuperação de senha, testes de integração, auditoria ou emissão fiscal.

O registro público cria somente usuários `USER`. Não existe fluxo público para criar administradores. O primeiro administrador deve ser provisionado por procedimento administrativo controlado antes de disponibilizar o sistema a usuários reais.

## Executar com Docker

1. Copie `.env.example` para `.env`.
2. Gere uma chave JWT com `openssl rand -base64 32` e configure em `JWT_SECRET`.
3. Substitua todas as senhas de exemplo.
4. Execute `docker compose up --build`.
5. Frontend: `http://localhost:8081`.
6. API: `http://localhost:8080`.

Não publique o `.env` no Git. Para ambiente de produção, substituir `JPA_DDL_AUTO=update` por migrações versionadas e configuração validada.

## Próxima entrega

Implementar o domínio de estoque profissional: categoria, unidade de medida, SKU/código, estoque mínimo, movimentações imutáveis de entrada/saída/ajuste, paginação, filtros e endpoints protegidos por perfil. Depois conectar a tela Angular ao backend.
