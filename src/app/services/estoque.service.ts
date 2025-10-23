import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RespostaEstoque } from '../models/estoque.model';

@Injectable({
  providedIn: 'root'
})
export class EstoqueService {
  private apiUrl = 'http://localhost:8081/api/stock';

  constructor(private http: HttpClient) { }

  // GET /api/stock/{produtoId} - Buscar informações de estoque
  buscarEstoque(produtoId: number): Observable<RespostaEstoque> {
    return this.http.get<RespostaEstoque>(`${this.apiUrl}/${produtoId}`);
  }
}