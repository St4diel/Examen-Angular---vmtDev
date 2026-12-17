import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { Categoria, Producto } from '../models/product';

@Service()
export class ProductsApi {
  private http = inject(HttpClient);
  private rest = `${environment.supabaseUrl}/rest/v1`;

  getAll(){
    return this.http.get<Producto[]>(`${this.rest}/exam_products`, {
      params: { select: '*', order: 'id.asc'}})
  }

  getCategoria(){
    return this.http.get<Categoria[]>(`${this.rest}/exam_categories`, {
      params: { select: '*', order: 'id.asc'},
    })
  }
}
