export interface RespostaEstoque {
  produtoId: number;
  produtoNome: string;
  produtoDescricao: string;
  produtoPreco: number;
  quantidadeEstoque: number;
  baixoEstoque: boolean;
  mensagem: string;
}