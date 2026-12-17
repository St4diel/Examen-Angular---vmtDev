import { CurrencyPipe } from '@angular/common';
import { Component, inject, signal   } from '@angular/core';
import { ProductsApi } from '../../core/services/products-api';
import { Categoria, Producto } from '../../core/models/product';
import { forkJoin } from 'rxjs';

@Component({
  imports: [CurrencyPipe],
  selector: 'app-productos',
  styleUrl: './productos.css',
  templateUrl: './productos.html',
})
export class Productos {
  private api = inject(ProductsApi);

  products = signal<Producto[]>([])
  categories = signal<Categoria[]>([])
  loading = signal(true)
  errorMessage = signal('')

  constructor(){
    forkJoin({ products: this.api.getAll(), categories: this.api.getCategoria() }).subscribe({
      next: ({ products, categories }) => {
        this.products.set(products);
        this.categories.set(categories);
        this.loading.set(false);
      },
      error: () => {
        this.errorMessage.set('No se pudieron cargar los productos. Intenta de nuevo.');
        this.loading.set(false);
      },
    });
  }
  categoryName(id: number): string {
    return this.categories().find(c => c.id === id)?.name ?? 'Sin categoría';
  }
}
