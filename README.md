# Gerenciador de Produtos - Angular 17

Um frontend moderno em Angular 17 para gerenciamento de produtos, consumindo duas APIs Java distintas.

## 🚀 Características

- **Interface Moderna**: Construído com Angular Material 17
- **Standalone Components**: Utilizando a nova arquitetura do Angular 17
- **Formulários Reativos**: Validação robusta de formulários
- **Integração Dupla de APIs**: Consome APIs de produtos e estoque
- **Responsivo**: Design adaptável para diferentes tamanhos de tela
- **Gerenciamento de Estado**: Usando RxJS para controle de estado

## 🏗️ Arquitetura

### APIs Consumidas

#### API de Produtos (http://localhost:8080)
- `GET /v1/produtos` - Listar todos os produtos
- `GET /v1/produtos/{id}` - Buscar produto por ID
- `POST /v1/produtos` - Criar novo produto
- `PUT /v1/produtos/{id}` - Atualizar produto
- `DELETE /v1/produtos/{id}` - Deletar produto

#### API de Estoque (http://localhost:8081)
- `GET /api/stock/{produtoId}` - Buscar informações de estoque

### Componentes Principais

- **ProdutoListaComponent**: Listagem de produtos com informações de estoque em tempo real
- **ProdutoFormComponent**: Formulário reativo para criação e edição de produtos
- **ProdutoDetalhesComponent**: Visualização detalhada de produtos com informações de estoque

### Serviços

- **ProdutoService**: Gerencia operações CRUD de produtos
- **EstoqueService**: Consulta informações de estoque

## 🛠️ Tecnologias

- Angular 17
- Angular Material 17
- TypeScript
- RxJS
- Angular Router
- Angular Reactive Forms

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── components/
│   │   ├── produto-lista/
│   │   ├── produto-form/
│   │   └── produto-detalhes/
│   ├── models/
│   │   ├── produto.model.ts
│   │   └── estoque.model.ts
│   ├── services/
│   │   ├── produto.service.ts
│   │   └── estoque.service.ts
│   ├── app.component.*
│   ├── app.config.ts
│   └── app.routes.ts
└── assets/
```

## 🚀 Executando o Projeto

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm (versão 9 ou superior)
- Angular CLI (`npm install -g @angular/cli`)

### Desenvolvimento

1. **Instalar dependências**:
   ```bash
   npm install
   ```

2. **Executar servidor de desenvolvimento**:
   ```bash
   ng serve
   ```
   
3. **Acessar aplicação**:
   Navegue para `http://localhost:4200/`

### Build para Produção

```bash
ng build --prod
```

Os arquivos de build serão gerados no diretório `dist/`.

## 🎯 Rotas da Aplicação

- `/produtos` - Lista de produtos
- `/produtos/novo` - Criar novo produto
- `/produtos/editar/:id` - Editar produto existente
- `/produtos/:id` - Visualizar detalhes do produto

## 🔧 Scripts Disponíveis

- `npm start` - Inicia o servidor de desenvolvimento
- `npm run build` - Build para produção
- `npm test` - Executa testes unitários
- `npm run lint` - Verificação de código

## 📝 Notas Importantes

### APIs Backend

Para o funcionamento completo da aplicação, certifique-se de que as seguintes APIs estejam rodando:

1. **API de Produtos** na porta 8080
2. **API de Estoque** na porta 8081

### CORS

As APIs backend devem estar configuradas para aceitar requisições CORS do frontend (localhost:4200).

### Tratamento de Erros

A aplicação inclui tratamento robusto de erros para:
- Falhas de conexão com as APIs
- Dados inválidos
- Estados de loading
- Feedbacks visuais para o usuário

## 🎨 Interface

A interface foi construída seguindo os princípios do Material Design, oferecendo:

- Navegação intuitiva
- Feedback visual de ações
- Estados de loading
- Mensagens de erro e sucesso
- Design responsivo

## 🔮 Próximos Passos

- Implementar testes unitários e e2e
- Adicionar paginação na listagem
- Implementar filtros e busca
- Adicionar upload de imagens para produtos
- Implementar cache de dados

## 📄 Licença

Este projeto foi criado para fins educacionais.
