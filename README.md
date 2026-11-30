# Estoque RealCar — Sistema de Gestão de Estoque

Sistema web para gerenciamento de produtos, com cadastro, consulta, atualização, exclusão e importação de dados por planilhas Excel (XLSX).

O projeto está em evolução para se tornar uma plataforma de gestão de oficina mecânica, utilizando Angular no Front-end e Java Spring Boot no Back-end.

## Funcionalidades

- [x] Importação de produtos por arquivos Excel (.xlsx).
- [x] Visualização de prévia antes da importação.
- [x] CRUD completo de produtos.
- [x] Busca e filtros de produtos.
- [x] Filtro de produtos com baixo estoque.
- [x] Paginação de resultados.
- [x] Interface web responsiva.
- [x] Validação dos dados importados.
- [ ] Histórico de importações.
- [ ] Exportação de produtos para Excel.
- [ ] Dashboard com indicadores.

## Arquitetura

### Backend — Java Spring Boot

O backend utiliza uma arquitetura em camadas:

| Camada | Responsabilidade |
|---|---|
| Controller | Exposição dos endpoints REST |
| Service | Regras de negócio e processamento |
| Repository | Acesso e persistência de dados |
| Entity | Representação das entidades |
| DTO | Transferência e validação de dados |

**Principais classes:**

- `ProdutoController`: endpoints REST.
- `ProdutoService`: regras de negócio dos produtos.
- `ExcelImportService`: processamento de planilhas.
- `ProdutoRepository`: acesso aos dados.
- `Produto`: entidade de produto.
- `ProdutoRequestDTO`: dados recebidos nas requisições.
- `ProdutoResponseDTO`: dados retornados pela API.

### Tecnologias do Backend

- Java 17+
- Spring Boot 3.1.5
- Spring Data JPA
- H2 Database
- Apache POI 5.2.3
- Jakarta Validation
- Lombok
- Maven

### Frontend

**Implementação original:**
- HTML5
- Tailwind CSS
- JavaScript
- Font Awesome

**Evolução arquitetural:**
- Angular
- TypeScript
- Angular Router
- Angular HttpClient
- RxJS

O Front-end Angular está sendo desenvolvido em `frontend/`.

## Requisitos

- Java 17 ou superior.
- Maven 3.6 ou superior.
- Node.js 22 para o Front-end Angular.
- npm.
- Navegador moderno.

## Instalação e execução

### 1. Backend

Acesse a pasta do projeto:

```bash
cd RealEstoqueJunho2026
```

Instale as dependências e compile:

```bash
mvn clean install
```

Execute a aplicação:

```bash
mvn spring-boot:run
```

Alternativamente, gere o pacote:

```bash
mvn clean package
```

Execute o JAR:

```bash
java -jar target/realcar-1.0-SNAPSHOT.jar
```

O backend estará disponível em:

`http://localhost:8080`

### 2. Frontend Angular

Acesse a pasta:

```bash
cd frontend
```

Instale as dependências:

```bash
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm start
```

O Front-end estará disponível em:

`http://localhost:4200`

> A integração entre os módulos Angular e os endpoints do Spring Boot está sendo implementada progressivamente.

## Importação de produtos via Excel

### Formato da planilha

O arquivo deve possuir extensão `.xlsx` e seguir esta estrutura:

| Nome | Quantidade | Preço |
|---|---:|---:|
| Notebook Dell | 15 | 4299.99 |
| Mouse Wireless | 42 | 129.90 |
| Teclado RGB | 8 | 349.90 |

**Regras da planilha:**

- A primeira linha deve conter os cabeçalhos.
- Coluna A: nome do produto.
- Coluna B: quantidade em número inteiro.
- Coluna C: preço em número decimal.

### Processo de importação

1. Acesse a seção de importação de planilhas.
2. Selecione um arquivo `.xlsx`.
3. Solicite a visualização dos dados.
4. Confira a prévia dos produtos.
5. Confirme a importação.
6. Os produtos serão processados e salvos no banco de dados.

## Endpoints da API

### Produtos

| Método | Endpoint | Descrição |
|---|---|---|
| GET | `/produtos` | Lista os produtos |
| GET | `/produtos/{id}` | Busca um produto |
| POST | `/produtos` | Cadastra um produto |
| PUT | `/produtos/{id}` | Atualiza um produto |
| DELETE | `/produtos/{id}` | Exclui um produto |

### Exemplo de resposta — GET `/produtos`

```json
[
  {
    "id": 1,
    "nome": "Notebook Dell",
    "quantidade": 15,
    "preco": 4299.99
  }
]
```

### Exemplo de requisição — POST `/produtos`

```json
{
  "nome": "Novo Produto",
  "quantidade": 10,
  "preco": 199.90
}
```

### Importação

| Método | Endpoint | Descrição |
|---|---|---|
| POST | `/produtos/importar/visualizar` | Visualiza os produtos da planilha |
| POST | `/produtos/importar` | Importa e salva os produtos |

Ambos recebem um arquivo através de `multipart/form-data`, utilizando o campo `file`.

### Exemplo de resposta — Visualização

```json
{
  "total": 5,
  "mensagem": "Produtos prontos para importar",
  "produtos": []
}
```

### Exemplo de resposta — Importação

```json
{
  "sucesso": true,
  "totalImportado": 5,
  "mensagem": "5 produto(s) importado(s) com sucesso"
}
```

## Estrutura do projeto

```text
RealEstoqueJunho2026/
├── src/
│   ├── main/
│   │   ├── java/com/estoque/realcar/
│   │   │   ├── controller/
│   │   │   ├── service/
│   │   │   ├── dto/
│   │   │   ├── repository/
│   │   │   ├── entity/
│   │   │   └── Main.java
│   │   └── resources/
│   │       ├── templates/
│   │       ├── static/
│   │       └── application.properties
│   └── test/
├── frontend/
│   ├── src/
│   ├── angular.json
│   ├── package.json
│   └── tsconfig.json
├── pom.xml
├── produtos_exemplo.xlsx
├── IMPLEMENTACAO_ETAPA_1.md
├── IMPLEMENTACAO_ETAPA_2.md
└── README.md
```

> A estrutura apresentada representa a organização lógica do projeto. Os diretórios e arquivos podem variar conforme a evolução da implementação.

## Tratamento de erros

O processamento das planilhas contempla validações para:

- Arquivos vazios.
- Formatos inválidos.
- Dados ausentes.
- Valores numéricos incorretos.
- Linhas vazias.
- Diferentes formatos de valores numéricos.

## ExcelImportService

### Principais métodos

| Método | Responsabilidade |
|---|---|
| `importarDePlanilha()` | Lê a planilha e retorna os produtos |
| `importarESalvar()` | Processa e persiste os produtos |
| `getCellStringValue()` | Extrai valores textuais |
| `getCellIntValue()` | Extrai valores inteiros |
| `getCellDoubleValue()` | Extrai valores decimais |
| `isRowEmpty()` | Verifica se uma linha está vazia |
| `isExcelFile()` | Valida o arquivo Excel |

O serviço também contempla diferentes representações de valores, como números armazenados como texto e decimais com vírgula ou ponto.

## Desenvolvimento

### Adicionar validações

As regras de validação da importação podem ser implementadas no método `extrairProdutoDaLinha()`, em `ExcelImportService.java`.

### Customizar as colunas

Para alterar as colunas utilizadas na importação:

```java
Cell nomeCell = row.getCell(0);
Cell quantidadeCell = row.getCell(1);
Cell precoCell = row.getCell(2);
```

## Exemplos de uso com cURL

### Visualizar importação

```bash
curl -F "file=@produtos.xlsx" \
  http://localhost:8080/produtos/importar/visualizar
```

### Importar produtos

```bash
curl -F "file=@produtos.xlsx" \
  http://localhost:8080/produtos/importar
```

### Listar produtos

```bash
curl http://localhost:8080/produtos
```

### Cadastrar produto

```bash
curl -X POST http://localhost:8080/produtos \
  -H "Content-Type: application/json" \
  -d '{"nome":"Novo","quantidade":5,"preco":99.90}'
```

## Configurações

As configurações do backend estão em:

`src/main/resources/application.properties`

Exemplos:

```properties
server.port=8080
spring.jpa.hibernate.ddl-auto=create-drop
spring.servlet.multipart.max-file-size=10MB
```

**Atenção:** `create-drop` recria as tabelas durante a inicialização e as remove ao encerrar a aplicação. Para ambientes com dados persistentes, utilize uma estratégia de migração e configuração adequada.

## Solução de problemas

### Erro ao importar Excel

- Confira se o arquivo possui extensão `.xlsx`.
- Verifique a ordem das colunas.
- Confira os valores numéricos.
- Verifique o tamanho do arquivo.

### Porta 8080 ocupada

Altere a configuração:

```properties
server.port=8081
```

### Problemas com o banco de dados

- Verifique a instalação do Java.
- Confira a configuração do banco.
- Execute `mvn clean install`.
- Consulte os logs do Spring Boot.

### Problemas com o Front-end

- Verifique a versão do Node.js.
- Confira as dependências do `package.json`.
- Execute `npm install`.
- Verifique a configuração do `angular.json`.
- Execute `npm start`.

## Próximas melhorias

- [ ] Suporte a múltiplas abas do Excel.
- [ ] Importação assíncrona de grandes arquivos.
- [ ] Exportação de dados para Excel.
- [ ] Validações customizáveis.
- [ ] Histórico de importações.
- [ ] Rollback de importações.
- [ ] Dashboard com gráficos.
- [ ] Autenticação e autorização.
- [ ] Auditoria de alterações.
- [ ] Testes automatizados.
- [ ] Integração completa entre Angular e Spring Boot.
- [ ] Containerização com Docker Compose.

## Evolução para gestão de oficina

O projeto está evoluindo de um sistema de estoque para uma plataforma de gestão de oficina mecânica.

A nova arquitetura utiliza:

- **Frontend:** Angular e TypeScript.
- **Backend:** Java e Spring Boot.
- **Comunicação:** API REST.
- **Persistência:** banco de dados relacional.
- **Infraestrutura:** Docker e Docker Compose.

Consulte os documentos de implementação:

- [Implementação da Etapa 1](IMPLEMENTACAO_ETAPA_1.md).
- [Implementação da Etapa 2 — Gestão de estoque](IMPLEMENTACAO_ETAPA_2.md).

## Licença

Este projeto está licenciado sob a licença MIT.

## Suporte

Para dúvidas, sugestões ou identificação de problemas, abra uma issue no repositório do projeto.
