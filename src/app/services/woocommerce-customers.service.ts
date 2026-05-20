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
  private api = "http://localhost/erp/wp-json"; // Usa la URL del entorno
  private auth = environment.wooAuth; // Usa las credenciales del entorno
  
  private getHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: this.auth,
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