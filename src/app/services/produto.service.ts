import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produto, CreateProdutoDto, UpdateProdutoDto } from '../models/produto.model';

@Injectable({
  providedIn: 'root'
})
export class ProdutoService {
  private apiUrl = 'http://localhost:8080/v1/produtos';

  constructor(private http: HttpClient) { }

  // GET /v1/produtos - Listar todos os produtos
  listarProdutos(): Observable<Produto[]> {
    return this.http.get<Produto[]>(this.apiUrl);
  }

  // GET /v1/produtos/{id} - Buscar produto por ID
  buscarProdutoPorId(id: number): Observable<Produto> {
    return this.http.get<Produto>(`${this.apiUrl}/${id}`);
  }

  // POST /v1/produtos - Criar produto
  criarProduto(produto: CreateProdutoDto): Observable<Produto> {
    return this.http.post<Produto>(this.apiUrl, produto);
  }

  // PUT /v1/produtos/{id} - Atualizar produto
  atualizarProduto(id: number, produto: UpdateProdutoDto): Observable<Produto> {
    return this.http.put<Produto>(`${this.apiUrl}/${id}`, produto);
  }

  // DELETE /v1/produtos/{id} - Deletar produto
  deletarProduto(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}