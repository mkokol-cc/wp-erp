import { Component, inject, OnInit, OnDestroy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { WoocommerceOrderService } from '../../../services/woocommerce-order.service';
import { WooOrder } from '../../../model/woo-order';
import { WooOrderListParams } from '../../../model/woo-order-list-params';
import { ToastService } from '../../../services/toast.service';
import { ConfirmService } from '../../../services/confirm.service';
import { environment } from '../../../../environment/environment.development';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent implements OnInit, OnDestroy {
  private orderService = inject(WoocommerceOrderService);
  private toastService = inject(ToastService);
  private confirmService = inject(ConfirmService);

  orders: WooOrder[] = [];
  isLoading = signal(false);

  // Parámetros de búsqueda y paginación
  params: WooOrderListParams = {
    page: 1,
    per_page: 10,
    orderby: 'date',
    order: 'desc',
    search: ''
  };

  totalOrders = 0;
  totalPages = 0;

  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  ngOnInit() {
    this.loadOrders();

    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(term => {
      this.params.search = term;
      this.params.page = 1;
      this.loadOrders();
    });
  }

  ngOnDestroy() {
    this.searchSubscription?.unsubscribe();
  }

  loadOrders() {
    this.isLoading.set(true);
    this.orderService.getOrders(this.params).subscribe({
      next: (response) => {
        this.orders = response.body || [];
        this.totalOrders = Number(response.headers.get('x-wp-total') || 0);
        this.totalPages = Number(response.headers.get('x-wp-totalpages') || 0);
        this.isLoading.set(false);
      },
      error: (err) => {
        this.toastService.show('Error al cargar pedidos', 'error');
        this.isLoading.set(false);
      }
    });
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchSubject.next(input.value);
  }

  changePage(newPage: number) {
    if (newPage >= 1 && newPage <= this.totalPages) {
      this.params.page = newPage;
      this.loadOrders();
    }
  }

  sort(column: any) {
    if (this.params.orderby === column) {
      this.params.order = this.params.order === 'asc' ? 'desc' : 'asc';
    } else {
      this.params.orderby = column;
      this.params.order = 'asc';
    }
    this.loadOrders();
  }

  resetFilters() {
    this.params = {
      page: 1,
      per_page: 10,
      orderby: 'date',
      order: 'desc',
      search: ''
    };
    this.loadOrders();
  }


  async deleteOrder(order: WooOrder) {
    const confirmed = await this.confirmService.confirm({
      title: 'Eliminar pedido',
      message: `¿Estás seguro de que deseas eliminar el pedido #${order.id}?`
    });

    if (!confirmed) return;

    if (environment.demoMode) {
      this.toastService.show('Modo demostración: Los cambios no se guardarán.', 'info');
      return;
    }

    this.orderService.deleteOrder(order.id!, false).subscribe({
      next: () => {
        this.toastService.show('Pedido movido a la papelera correctamente');
        // Actualizar la lista localmente para no tener que recargar todo de la API
        this.orders = this.orders.filter(o => o.id !== order.id);
      },
      error: (err) => {
        this.toastService.show('Error al eliminar el pedido', 'error');
        console.error('Error API:', err);
      }
    });
  }
}
