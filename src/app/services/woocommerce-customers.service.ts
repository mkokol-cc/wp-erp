import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { WooAnalyticsCustomer } from '../model/woo-analytics-customer';
import { environment } from '../../environment/environment.development';

@Injectable({
  providedIn: 'root'
})
export class WoocommerceCustomersService {
  
  private http = inject(HttpClient);
  // Derivamos la base removiendo la versión de WC para acceder a otros namespaces (analytics)
  private api = environment.apiUrl.split('/wc/v3')[0]; 
  
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: environment.wooAuth,
      'Content-Type': 'application/json'
    });
  }

  getCustomers(): Observable<WooAnalyticsCustomer[]> {
    return this.http.get<WooAnalyticsCustomer[]>(
      `${this.api}/wc-analytics/customers`,
      {
        headers: this.getHeaders()
      }
    );
  }

}