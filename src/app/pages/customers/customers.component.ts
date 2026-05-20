import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { WoocommerceCustomersService } from '../../services/woocommerce-customers.service';
import { WooAnalyticsCustomer } from '../../model/woo-analytics-customer';
import { ToastService } from '../../services/toast.service';
import { Subject, Subscription, debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.css'
})
export class CustomersComponent implements OnInit, OnDestroy {
  private customerService = inject(WoocommerceCustomersService);
  private toastService = inject(ToastService);

  customers = signal<WooAnalyticsCustomer[]>([]);
  filteredCustomers = signal<WooAnalyticsCustomer[]>([]); // Para el filtrado en el lado del cliente
  isLoading = signal(false);
  searchTerm = signal('');

  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  ngOnInit() {
    this.loadCustomers();

    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(400), // Espera 400ms después de la última pulsación de tecla
      distinctUntilChanged() // Solo emite si el valor es diferente al anterior
    ).subscribe(term => {
      this.filterCustomers(term);
    });
  }

  ngOnDestroy() {
    this.searchSubscription?.unsubscribe();
  }

  loadCustomers() {
    this.isLoading.set(true);
    this.customerService.getCustomers().subscribe({
      next: (data) => {
        this.customers.set(data);
        this.filteredCustomers.set(data); // Inicializa la lista filtrada con todos los clientes
        this.isLoading.set(false);
      },
      error: (err) => {
        this.toastService.show('Error al cargar clientes', 'error');
        console.error('Error API:', err);
        this.isLoading.set(false);
      }
    });
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchSubject.next(input.value);
  }

  filterCustomers(term: string) {
    const lowerCaseTerm = term.toLowerCase();
    if (!lowerCaseTerm) {
      this.filteredCustomers.set(this.customers());
    } else {
      this.filteredCustomers.set(
        this.customers().filter(customer =>
          customer.name.toLowerCase().includes(lowerCaseTerm) ||
          customer.email.toLowerCase().includes(lowerCaseTerm) ||
          customer.username.toLowerCase().includes(lowerCaseTerm) ||
          customer.city.toLowerCase().includes(lowerCaseTerm) ||
          customer.country.toLowerCase().includes(lowerCaseTerm)
        )
      );
    }
  }

}
