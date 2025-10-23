import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProdutoService } from '../../services/produto.service';
import { EstoqueService } from '../../services/estoque.service';
import { Produto } from '../../models/produto.model';
import { RespostaEstoque } from '../../models/estoque.model';
import { forkJoin } from 'rxjs';

export interface ProdutoComEstoque extends Produto {
  estoque?: RespostaEstoque;
  carregandoEstoque?: boolean;
}

@Component({
  selector: 'app-produto-lista',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './produto-lista.component.html',
  styleUrl: './produto-lista.component.css'
})
export class ProdutoListaComponent implements OnInit {
  produtos: ProdutoComEstoque[] = [];
  loading = true;
  displayedColumns: string[] = ['nome', 'categoria', 'preco', 'estoque', 'acoes'];

  constructor(
    private produtoService: ProdutoService,
    private estoqueService: EstoqueService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.carregarProdutos();
  }

  carregarProdutos(): void {
    this.loading = true;
    this.produtoService.listarProdutos().subscribe({
      next: (produtos) => {
        this.produtos = produtos.map(produto => ({ ...produto, carregandoEstoque: true }));
        this.carregarEstoqueProdutos();
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar produtos:', error);
        this.snackBar.open('Erro ao carregar produtos', 'Fechar', { duration: 3000 });
        this.loading = false;
      }
    });
  }

  carregarEstoqueProdutos(): void {
    this.produtos.forEach((produto, index) => {
      if (produto.id) {
        this.estoqueService.buscarEstoque(produto.id).subscribe({
          next: (estoque) => {
            this.produtos[index].estoque = estoque;
            this.produtos[index].carregandoEstoque = false;
          },
          error: (error) => {
            console.error(`Erro ao carregar estoque do produto ${produto.id}:`, error);
            this.produtos[index].carregandoEstoque = false;
          }
        });
      }
    });
  }

  deletarProduto(id: number): void {
    if (confirm('Tem certeza que deseja deletar este produto?')) {
      this.produtoService.deletarProduto(id).subscribe({
        next: () => {
          this.snackBar.open('Produto deletado com sucesso', 'Fechar', { duration: 3000 });
          this.carregarProdutos();
        },
        error: (error) => {
          console.error('Erro ao deletar produto:', error);
          this.snackBar.open('Erro ao deletar produto', 'Fechar', { duration: 3000 });
        }
      });
    }
  }
}
