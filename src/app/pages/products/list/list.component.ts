import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WooProduct } from '../../../model/woo-product';
import { WooProductListParams } from '../../../model/woo-product-list-params';
import { WoocommerceService } from '../../../services/woocommerce.service';
import { RouterModule } from '@angular/router';
import { ConfirmService } from '../../../services/confirm.service';
import { ToastService } from '../../../services/toast.service';
import { Subject, Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { FormsModule } from '@angular/forms';
import { environment } from '../../../../environment/environment.development';

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './list.component.html',
  styleUrl: './list.component.css'
})
export class ListComponent implements OnInit, OnDestroy {
  private wooService = inject(WoocommerceService);
  private confirmService = inject(ConfirmService);
  private toastService = inject(ToastService);

  products: WooProduct[] = [];
  
  // Estado de paginación y filtros
  params: WooProductListParams = {
    page: 1,
    per_page: 10,
    orderby: 'date',
    order: 'desc',
  };

  totalProducts = 0;
  totalPages = 0;

  // Búsqueda en vivo
  private searchSubject = new Subject<string>();
  private searchSubscription?: Subscription;

  ngOnInit(): void {
    this.loadProducts();

    // Configurar búsqueda reactiva con debouncing (400ms)
    this.searchSubscription = this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(searchTerm => {
      this.params.search = searchTerm;
      this.params.page = 1; // Volver a la primera página al buscar
      this.loadProducts();
    });
  }

  ngOnDestroy(): void {
    this.searchSubscription?.unsubscribe();
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchSubject.next(input.value);
  }

  loadProducts(): void {
    this.wooService.getProducts(this.params).subscribe({
      next: (response) => {
        this.products = response.body || [];
        // Leer metadatos de paginación de los headers
        this.totalProducts = Number(response.headers.get('x-wp-total') || 0);
        this.totalPages = Number(response.headers.get('x-wp-totalpages') || 0);
      },
      error: (err) => console.error('Error al cargar productos', err)
    });
  }

  changePage(newPage: number): void {
    if (newPage >= 1 && newPage <= this.totalPages) {
      this.params.page = newPage;
      this.loadProducts();
    }
  }

  sort(column: any): void {
    if (this.params.orderby === column) {
      this.params.order = this.params.order === 'asc' ? 'desc' : 'asc';
    } else {
      this.params.orderby = column;
      this.params.order = 'asc';
    }
    this.loadProducts();
  }

  async deleteProduct(product: WooProduct) {
    const confirmed = await this.confirmService.confirm({
      title: 'Eliminar producto',
      message: `¿Seguro que deseas eliminar "${product.name}"?`
    });
    if (!confirmed) return;

    if (environment.demoMode) {
      this.toastService.show('Modo demostración: Los cambios no se guardarán.', 'info');
      return;
    }

    this.wooService.deleteProduct(product.id!, false).subscribe({
      next: () => {
        this.toastService.show('Producto eliminado correctamente');
        // eliminar visualmente sin recargar
        this.products = this.products.filter(p => p.id !== product.id);
      },
      error: () => {
        this.toastService.show(
          'Error al eliminar producto',
          'error'
        );
      }
    });
  }

  resetFilters(): void {
    this.params = {
      page: 1,
      per_page: 10,
      orderby: 'date',
      order: 'desc',
    };
    this.loadProducts();
  }
}
