# RealEstoque — Etapa 2: Gestão de estoque

## O que foi implementado

### Backend (Spring Boot)
- Produto enriquecido com categoria, unidade, estoque mínimo, ativo, versão otimista e timestamps.
- Pesquisa paginada por código/descrição e filtro de estoque baixo: `GET /produtos/pesquisa`.
- Cadastro de produto registra o saldo inicial como uma entrada no histórico.
- Edição de dados cadastrais não altera o saldo.
- Exclusão lógica preserva produtos e histórico.
- Movimentações de entrada, saída e ajuste com saldo anterior/posterior, motivo, documento e usuário.
- Bloqueio pessimista da linha do produto durante movimentação, evitando concorrência no saldo.
- Saída acima do saldo disponível é rejeitada.
- Testes unitários das regras de entrada, saída, ajuste e saldo insuficiente.

### Frontend (Angular 20)
- Login integrado ao endpoint JWT existente e interceptor de autenticação.
- Proteção de rotas do dashboard e estoque.
- Listagem conectada à API, pesquisa, filtro, paginação e status de estoque mínimo.
- Formulários para cadastro e edição de produtos.
- Registro de entradas, saídas e ajustes.
- Consulta do histórico por produto.

## Endpoints

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/produtos/pesquisa?termo=&baixoEstoque=false&pagina=0&tamanho=10` | Pesquisa paginada |
| GET | `/produtos` | Lista legada de produtos ativos |
| GET | `/produtos/{id}` | Consulta por ID |
| POST | `/produtos` | Cadastro com saldo inicial |
| PUT | `/produtos/{id}` | Atualiza dados cadastrais, sem alterar saldo |
| DELETE | `/produtos/{id}` | Desativa produto sem apagar histórico |
| POST | `/api/estoque/movimentacoes/produto/{id}` | Registra movimentação |
| GET | `/api/estoque/movimentacoes/produto/{id}?pagina=0&tamanho=10` | Histórico do produto |
| GET | `/api/estoque/movimentacoes` | Consulta movimentações |

Todas as rotas operacionais exigem `Authorization: Bearer <token>`.

### Exemplo de entrada

```json
{
  "tipo": "ENTRADA",
  "quantidade": 12,
  "motivo": "Compra de peças",
  "documentoReferencia": "NF-1234"
}
```

### Exemplo de saída

```json
{
  "tipo": "SAIDA",
  "quantidade": 2,
  "motivo": "Consumo na oficina",
  "documentoReferencia": "OS-2026-0001"
}
```

### Exemplo de ajuste

No tipo `AJUSTE`, `quantidade` representa o novo saldo físico contado, podendo ser zero. O histórico armazena a diferença entre o saldo anterior e o novo saldo.

## Executar localmente

1. Suba o MySQL e o backend conforme o `.env.example` e `docker-compose.yml`.
2. Em outro terminal:

```bash
cd frontend
npm install
npm start
```

3. Acesse `http://localhost:4200/login`.
4. Entre com um usuário previamente cadastrado no endpoint `/api/auth/register`.

O Angular usa `proxy.conf.json` para encaminhar `/api` e `/produtos` para `http://localhost:8080`. No Docker, o Nginx faz esse encaminhamento para o serviço backend.

## Regras e observações

- Saldo só muda por movimentação; a edição do produto não aceita alteração direta de quantidade.
- Entrada e saída exigem quantidade maior que zero.
- Ajuste representa o novo saldo contado e permite zero.
- Saída não pode ultrapassar o saldo atual.
- A exclusão é lógica (`ativo=false`) para manter rastreabilidade.
- O cadastro inicial e importação Excel registram entrada inicial no histórico.
- O histórico identifica o usuário autenticado nas movimentações. A importação legada identifica `importacao`.
- O cadastro público atual atribui perfil `USER`; administração de equipe e matriz definitiva de permissões por função ainda precisam ser implementadas antes de uso multiusuário em produção.
- O isolamento de dados por oficina (`oficina_id`) ainda não está implementado.

## Validação

Os testes JUnit estão em `src/test/java/com/estoque/realcar/service/MovimentacaoEstoqueServiceTest.java`.
Neste ambiente, não foi possível executar Maven ou Docker. A instalação das dependências Angular também não concluiu por timeout de rede. Execute `mvn test` e `npm install && npm run build` no ambiente local antes de publicar.
