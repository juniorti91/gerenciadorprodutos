import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProdutoService } from '../../services/produto.service';
import { EstoqueService } from '../../services/estoque.service';
import { Produto } from '../../models/produto.model';
import { RespostaEstoque } from '../../models/estoque.model';

@Component({
  selector: 'app-produto-detalhes',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatChipsModule,
    MatDividerModule
  ],
  templateUrl: './produto-detalhes.component.html',
  styleUrl: './produto-detalhes.component.css'
})
export class ProdutoDetalhesComponent implements OnInit {
  produto: Produto | null = null;
  estoque: RespostaEstoque | null = null;
  loading = true;
  loadingEstoque = true;
  produtoId: number | null = null;

  constructor(
    private produtoService: ProdutoService,
    private estoqueService: EstoqueService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.produtoId = +params['id'];
      this.carregarProduto();
      this.carregarEstoque();
    });
  }

  carregarProduto(): void {
    if (this.produtoId) {
      this.loading = true;
      this.produtoService.buscarProdutoPorId(this.produtoId).subscribe({
        next: (produto) => {
          this.produto = produto;
          this.loading = false;
        },
        error: (error) => {
          console.error('Erro ao carregar produto:', error);
          this.snackBar.open('Erro ao carregar produto', 'Fechar', { duration: 3000 });
          this.router.navigate(['/produtos']);
        }
      });
    }
  }

  carregarEstoque(): void {
    if (this.produtoId) {
      this.loadingEstoque = true;
      this.estoqueService.buscarEstoque(this.produtoId).subscribe({
        next: (estoque) => {
          this.estoque = estoque;
          this.loadingEstoque = false;
        },
        error: (error) => {
          console.error('Erro ao carregar estoque:', error);
          this.loadingEstoque = false;
        }
      });
    }
  }

  editarProduto(): void {
    if (this.produtoId) {
      this.router.navigate(['/produtos/editar', this.produtoId]);
    }
  }

  deletarProduto(): void {
    if (this.produtoId && confirm('Tem certeza que deseja deletar este produto?')) {
      this.produtoService.deletarProduto(this.produtoId).subscribe({
        next: () => {
          this.snackBar.open('Produto deletado com sucesso', 'Fechar', { duration: 3000 });
          this.router.navigate(['/produtos']);
        },
        error: (error) => {
          console.error('Erro ao deletar produto:', error);
          this.snackBar.open('Erro ao deletar produto', 'Fechar', { duration: 3000 });
        }
      });
    }
  }

  voltarParaLista(): void {
    this.router.navigate(['/produtos']);
  }

  getStatusColor(status: string): string {
    switch (status?.toLowerCase()) {
      case 'disponivel':
        return 'primary';
      case 'indisponivel':
        return 'warn';
      case 'baixo':
        return 'accent';
      default:
        return '';
    }
  }

  getStatusIcon(status: string): string {
    switch (status?.toLowerCase()) {
      case 'disponivel':
        return 'check_circle';
      case 'indisponivel':
        return 'cancel';
      case 'baixo':
        return 'warning';
      default:
        return 'help';
    }
  }
}
