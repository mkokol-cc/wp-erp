import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { WoocommerceService } from '../../services/woocommerce.service';
import { WoocommerceOrderService } from '../../services/woocommerce-order.service';
import { WooProduct } from '../../model/woo-product';
import { WooOrderLineItem } from '../../model/woo-order-line-item';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { ToastService } from '../../services/toast.service';
import { environment } from '../../../environment/environment.development';

interface CartItem extends WooProduct {
  quantity: number;
}

@Component({
  selector: 'app-point-of-sale',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './point-of-sale.component.html',
  styleUrl: './point-of-sale.component.css'
})
export class PointOfSaleComponent implements OnInit {
  private wooService = inject(WoocommerceService);
  private orderService = inject(WoocommerceOrderService);
  private toastService = inject(ToastService);

  products = signal<WooProduct[]>([]);
  cart = signal<CartItem[]>([]);
  isLoading = signal(false);
  isMobileCartVisible = signal(false); // Nuevo estado para móviles

  private searchSubject = new Subject<string>();

  // Cálculo automático del total de la venta
  total = computed(() => {
    return this.cart().reduce((acc, item) => acc + (parseFloat(item.price || '0') * item.quantity), 0);
  });

  ngOnInit() {
    this.loadProducts();
    
    // Búsqueda reactiva
    this.searchSubject.pipe(
      debounceTime(400),
      distinctUntilChanged()
    ).subscribe(term => {
      this.loadProducts(term);
    });
  }

  loadProducts(search?: string) {
    this.isLoading.set(true);
    this.wooService.getProducts({ search, per_page: 20, status: 'publish' }).subscribe({
      next: (res) => {
        this.products.set(res.body || []);
        this.isLoading.set(false);
      },
      error: () => this.isLoading.set(false)
    });
  }

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    this.searchSubject.next(input.value);
  }

  addToCart(product: WooProduct) {
    this.cart.update(items => {
      const existing = items.find(i => i.id === product.id);
      if (existing) {
        return items.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...items, { ...product, quantity: 1 }];
    });
  }

  updateQuantity(productId: number, delta: number) {
    this.cart.update(items => {
      return items.map(item => {
        if (item.id === productId) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  }

  toggleMobileCart() {
    this.isMobileCartVisible.update(v => !v);
  }

  checkout() {
    if (this.cart().length === 0) return;

    if (environment.demoMode) {
      this.toastService.show('Modo demostración: Los cambios no se guardarán.', 'info');
      return;
    }

    const lineItems: WooOrderLineItem[] = this.cart().map(item => ({
      product_id: item.id,
      quantity: item.quantity
    }));

    this.isLoading.set(true);
    this.orderService.createOrder({ line_items: lineItems, status: 'completed' }).subscribe({
      next: () => {
        this.toastService.show('Venta realizada con éxito');
        this.cart.set([]);
        this.isMobileCartVisible.set(false); // Cerrar carrito al terminar
        this.isLoading.set(false);
      },
      error: () => {
        this.toastService.show('Error al procesar la venta', 'error');
        this.isLoading.set(false);
      }
    });
  }
}
