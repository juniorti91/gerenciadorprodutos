import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProdutoService } from '../../services/produto.service';
import { Produto, CreateProdutoDto, UpdateProdutoDto } from '../../models/produto.model';

@Component({
  selector: 'app-produto-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule
  ],
  templateUrl: './produto-form.component.html',
  styleUrl: './produto-form.component.css'
})
export class ProdutoFormComponent implements OnInit {
  produtoForm: FormGroup;
  isEditMode = false;
  produtoId: number | null = null;
  loading = false;

  categorias = [
    'Eletrônicos',
    'Roupas',
    'Casa e Jardim',
    'Esportes',
    'Livros',
    'Brinquedos',
    'Beleza',
    'Alimentação',
    'Automotivo',
    'Outros'
  ];

  constructor(
    private fb: FormBuilder,
    private produtoService: ProdutoService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {
    this.produtoForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(2)]],
      descricao: ['', [Validators.required, Validators.minLength(10)]],
      preco: ['', [Validators.required, Validators.min(0.01)]],
      quantidadeEstoque: ['', [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.produtoId = +params['id'];
        this.carregarProduto();
      }
    });
  }

  carregarProduto(): void {
    if (this.produtoId) {
      this.loading = true;
      this.produtoService.buscarProdutoPorId(this.produtoId).subscribe({
        next: (produto) => {
          this.produtoForm.patchValue({
            nome: produto.nome,
            descricao: produto.descricao,
            preco: produto.preco,
            quantidadeEstoque: produto.quantidadeEstoque
          });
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

  onSubmit(): void {
    if (this.produtoForm.valid) {
      this.loading = true;
      const formData = this.produtoForm.value;

      if (this.isEditMode && this.produtoId) {
  const updateData: UpdateProdutoDto = formData;
  this.produtoService.atualizarProduto(this.produtoId, updateData).subscribe({
          next: () => {
            this.snackBar.open('Produto atualizado com sucesso', 'Fechar', { duration: 3000 });
            this.router.navigate(['/produtos']);
          },
          error: (error) => {
            console.error('Erro ao atualizar produto:', error);
            this.snackBar.open('Erro ao atualizar produto', 'Fechar', { duration: 3000 });
            this.loading = false;
          }
        });
      } else {
  const createData: CreateProdutoDto = formData;
  this.produtoService.criarProduto(createData).subscribe({
          next: () => {
            this.snackBar.open('Produto criado com sucesso', 'Fechar', { duration: 3000 });
            this.router.navigate(['/produtos']);
          },
          error: (error) => {
            console.error('Erro ao criar produto:', error);
            this.snackBar.open('Erro ao criar produto', 'Fechar', { duration: 3000 });
            this.loading = false;
          }
        });
      }
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.router.navigate(['/produtos']);
  }

  private markFormGroupTouched(): void {
    Object.keys(this.produtoForm.controls).forEach(key => {
      const control = this.produtoForm.get(key);
      control?.markAsTouched();
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.produtoForm.get(fieldName);
    if (control?.hasError('required')) {
      return `${fieldName} é obrigatório`;
    }
    if (control?.hasError('minlength')) {
      const requiredLength = control.getError('minlength').requiredLength;
      return `${fieldName} deve ter pelo menos ${requiredLength} caracteres`;
    }
    if (control?.hasError('min')) {
      return `${fieldName} deve ser maior que zero`;
    }
    return '';
  }
}
