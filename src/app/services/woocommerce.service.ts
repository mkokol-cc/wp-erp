import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { WooProduct } from '../model/woo-product';
import { WooProductListParams } from '../model/woo-product-list-params';
import { environment } from '../../environment/environment.development';

@Injectable({
  providedIn: 'root'
})
export class WoocommerceService {

  private http = inject(HttpClient);
  private api = environment.apiUrl; // Usa la URL del entorno

  getProducts(params?: WooProductListParams): Observable<HttpResponse<WooProduct[]>> {
    let httpParams = new HttpParams();

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        // Solo agregamos el parámetro si tiene un valor real (no vacío, ni null/undefined)
        if (value !== undefined && value !== null && value !== '') {
          httpParams = httpParams.set(key, value.toString());
        }
      });
    }

    return this.http.get<WooProduct[]>(
      `${this.api}/products`,
      {
        headers: this.getHeaders(), // Usar el método getHeaders
        params: httpParams,
        observe: 'response'
      }
    );
  }
  createProduct(product: WooProduct): Observable<WooProduct> {
    return this.http.post<WooProduct>(
      `${this.api}/products`,
      product,
      {
        headers: this.getHeaders() // Usar el método getHeaders
      }
    );
  }
  updateProduct(id: number, product: Partial<WooProduct>): Observable<WooProduct> {
    return this.http.put<WooProduct>(
      `${this.api}/products/${id}`,
      product,
      {
        headers: this.getHeaders() // Usar el método getHeaders
      }
    );
  }
  getProductById(id: number): Observable<WooProduct> {
    return this.http.get<WooProduct>(
      `${this.api}/products/${id}`,
      {
        headers: this.getHeaders() // Usar el método getHeaders
      }
    );
  }
  deleteProduct(id: number, force:boolean = false): Observable<any> {
    return this.http.delete(
      `${this.api}/products/${id}${force ? '?force=true' : ''}`,
      {
        headers: this.getHeaders() // Usar el método getHeaders
      }
    );
  }

  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: environment.wooAuth,
      'Content-Type': 'application/json'
    });
  }

}
