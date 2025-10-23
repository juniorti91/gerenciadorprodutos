# Gerenciador de Produtos - Angular 17

Este é um frontend Angular 17 para gerenciamento de produtos que consome duas APIs Java:

## APIs Consumidas

### API de Produtos (Porta 8080)
- **GET** `/v1/produtos` - Listar todos os produtos
- **GET** `/v1/produtos/{id}` - Buscar produto por ID
- **POST** `/v1/produtos` - Criar produto
- **PUT** `/v1/produtos/{id}` - Atualizar produto  
- **DELETE** `/v1/produtos/{id}` - Deletar produto

### API de Estoque (Porta 8081)
- **GET** `/api/stock/{produtoId}` - Buscar informações de estoque

## Estrutura do Projeto

### Componentes
- **ProdutoListaComponent**: Listagem de produtos com informações de estoque
- **ProdutoFormComponent**: Formulário para criar/editar produtos
- **ProdutoDetalhesComponent**: Visualização detalhada de um produto

### Serviços
- **ProdutoService**: Operações CRUD para produtos
- **EstoqueService**: Consulta informações de estoque

### Modelos
- **Produto**: Interface para produtos
- **CreateProdutoDto**: DTO para criação de produtos
- **UpdateProdutoDto**: DTO para atualização de produtos
- **RespostaEstoque**: Interface para informações de estoque

## Tecnologias Utilizadas
- Angular 17 (Standalone Components)
- Angular Material 17
- TypeScript
- RxJS
- Angular Reactive Forms

## Rotas
- `/produtos` - Lista de produtos
- `/produtos/novo` - Criar novo produto
- `/produtos/editar/:id` - Editar produto
- `/produtos/:id` - Detalhes do produto

## Recursos
- Interface responsiva com Angular Material
- Formulários reativos com validação
- Integração com duas APIs distintas
- Gerenciamento de estado com RxJS
- Tratamento de erros e loading states