import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { WoocommerceOrderService } from '../../../services/woocommerce-order.service';
import { ToastService } from '../../../services/toast.service';
import { environment } from '../../../../environment/environment.development';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent implements OnInit {
  private fb = inject(FormBuilder);
  private orderService = inject(WoocommerceOrderService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  orderId: number | null = null;
  isSubmitting = signal(false);

  // Control de secciones expandibles
  openSections: { [key: string]: boolean } = {
    general: true,
    billing: false,
    shipping: false,
    items: false
  };

  toggleSection(section: string) {
    this.openSections[section] = !this.openSections[section];
  }

  orderForm: FormGroup = this.fb.group({
    status: ['pending', Validators.required],
    currency: ['USD', Validators.required],
    customer_note: [''],
    billing: this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      company: [''],
      address_1: ['', Validators.required],
      address_2: [''],
      city: ['', Validators.required],
      state: [''],
      postcode: [''],
      country: ['AR'],
      email: ['', [Validators.required, Validators.email]],
      phone: ['']
    }),
    shipping: this.fb.group({
      first_name: [''],
      last_name: [''],
      company: [''],
      address_1: [''],
      address_2: [''],
      city: [''],
      state: [''],
      postcode: [''],
      country: ['AR']
    })
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.orderId = +id;
      this.loadOrderData(this.orderId);
    }
  }

  loadOrderData(id: number) {
    this.orderService.getOrderById(id).subscribe({
      next: (order) => {
        this.orderForm.patchValue({
          status: order.status,
          currency: order.currency,
          customer_note: order.customer_note,
          billing: order.billing,
          shipping: order.shipping
        });
      },
      error: () => this.toastService.show('Error al cargar el pedido', 'error')
    });
  }

  copyBillingToShipping() {
    const billingValues = this.orderForm.get('billing')?.value;
    this.orderForm.get('shipping')?.patchValue({
      first_name: billingValues.first_name,
      last_name: billingValues.last_name,
      company: billingValues.company,
      address_1: billingValues.address_1,
      address_2: billingValues.address_2,
      city: billingValues.city,
      state: billingValues.state,
      postcode: billingValues.postcode,
      country: billingValues.country
    });
    this.toastService.show('Datos de facturación copiados a envío');
  }

  onSubmit() {
    if (this.orderForm.valid) {
      if (environment.demoMode) {
        this.toastService.show('Modo demostración: Los cambios no se guardarán.', 'info');
        return;
      }

      this.isSubmitting.set(true);
      const payload = this.orderForm.value;

      const request = this.orderId 
        ? this.orderService.updateOrder(this.orderId, payload)
        : this.orderService.createOrder(payload);

      request.subscribe({
        next: () => {
          this.isSubmitting.set(false);
          this.toastService.show(this.orderId ? 'Pedido actualizado' : 'Pedido creado con éxito');
          this.router.navigate(['/pedidos']);
        },
        error: (err) => {
          this.isSubmitting.set(false);
          this.toastService.show('Error al guardar en WooCommerce', 'error');
          console.error(err);
        }
      });
    } else {
      this.markFormGroupTouched(this.orderForm);
    }
  }

  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if ((control as any).controls) this.markFormGroupTouched(control as FormGroup);
    });
  }
}
