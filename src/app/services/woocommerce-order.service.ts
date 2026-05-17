import {
  HttpClient,
  HttpHeaders,
  HttpResponse
} from '@angular/common/http';

import { inject, Injectable } from '@angular/core';

import { Observable } from 'rxjs';

import { WooOrder } from '../model/woo-order';

import { WooOrderListParams } from '../model/woo-order-list-params';
import { environment } from '../../environment/environment.development';

@Injectable({
  providedIn: 'root'
})
export class WoocommerceOrderService {
  private http = inject(HttpClient);
  private api = environment.apiUrl; // Usa la URL del entorno
  private auth = environment.wooAuth; // Usa las credenciales del entorno
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: this.auth,
      'Content-Type': 'application/json'
    });

  }

  getOrders(params?: WooOrderListParams): Observable<HttpResponse<WooOrder[]>> {

    return this.http.get<WooOrder[]>(
      `${this.api}/orders`,
      {
        headers: this.getHeaders(),
        params: params as any,
        observe: 'response'
      }
    );

  }

  getOrderById(id: number): Observable<WooOrder> {

    return this.http.get<WooOrder>(
      `${this.api}/orders/${id}`,
      {
        headers: this.getHeaders()
      }
    );

  }

  createOrder(order: WooOrder): Observable<WooOrder> {
    return this.http.post<WooOrder>(
      `${this.api}/orders`,
      order,
      {
        headers: this.getHeaders()
      }
    );
  }

  updateOrder(id: number, order: Partial<WooOrder>): Observable<WooOrder> {
    return this.http.put<WooOrder>(
      `${this.api}/orders/${id}`,
      order,
      {
        headers: this.getHeaders()
      }
    );
  }

  deleteOrder(id: number, force: boolean = false): Observable<any> {
    return this.http.delete(
      `${this.api}/orders/${id}`,
      {
        headers: this.getHeaders(),
        params: {
          force
        }
      }
    );
  }

}