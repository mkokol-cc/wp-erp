import { Component, inject, signal, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { ToastService } from '../../../services/toast.service';
import { WoocommerceService } from '../../../services/woocommerce.service';
import { environment } from '../../../../environment/environment.development';

@Component({
  selector: 'app-create',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './create.component.html',
  styleUrl: './create.component.css'
})
export class CreateComponent implements OnInit {
  private fb = inject(FormBuilder);
  private wooService = inject(WoocommerceService);
  private toastService = inject(ToastService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  productId: number | null = null;
  
  // Estado de carga para el botón
  isSubmitting = signal(false);

  // Clases CSS para los botones de categoría según su estado
  getCategoryClass(selected: boolean) {
    return selected 
      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
      : 'bg-slate-800 text-slate-400 hover:bg-slate-700';
  }

  // Mock de categorías para la selección visual
  categories = [
    { id: 1, name: 'Muebles', selected: false },
    { id: 2, name: 'Oficina', selected: false },
    { id: 3, name: 'Tecnología', selected: false },
    { id: 4, name: 'Accesorios', selected: false }
  ];

  // Control de las secciones expandibles (Acordeón)
  openSections: { [key: string]: boolean } = {
    general: true,   // La primera abierta por defecto
    pricing: false,
    inventory: false,
    shipping: false,
    description: false
  };

  toggleSection(section: string) {
    this.openSections[section] = !this.openSections[section];
  }

  ngOnInit() {
    // Detectar si estamos en modo edición
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.productId = +id;
      this.loadProductData(this.productId);
    }
  }

  loadProductData(id: number) {
    this.wooService.getProductById(id).subscribe({
      next: (product) => {
        this.productForm.patchValue({
          name: product.name,
          type: product.type,
          status: product.status,
          featured: product.featured,
          catalog_visibility: product.catalog_visibility,
          sku: product.sku,
          regular_price: product.regular_price,
          sale_price: product.sale_price,
          description: product.description,
          short_description: product.short_description,
          manage_stock: product.manage_stock,
          stock_quantity: product.stock_quantity,
          weight: product.weight,
          dimensions: product.dimensions,
          image_url: product.images?.[0]?.src || ''
        });

        // Sincronizar categorías seleccionadas
        if (product.categories) {
          const wooCatIds = product.categories.map(c => c.id);
          this.categories.forEach(c => c.selected = wooCatIds.includes(c.id));
        }
      },
      error: () => this.toastService.show('No se pudo cargar el producto', 'error')
    });
  }

  productForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(3)]],
    type: ['simple', Validators.required],
    status: ['publish', Validators.required],
    featured: [false],
    catalog_visibility: ['visible', Validators.required],
    sku: [''],
    regular_price: ['', Validators.required],
    sale_price: [''],
    description: [''],
    short_description: [''],
    manage_stock: [false],
    stock_quantity: [null],
    weight: [''],
    dimensions: this.fb.group({
      length: [''],
      width: [''],
      height: ['']
    }),
    image_url: [''],
  });

  onSubmit() {
    if (this.productForm.valid) {
      if (environment.demoMode) {
        this.toastService.show('Modo demostración: Los cambios no se guardarán.', 'info');
        return;
      }

      this.isSubmitting.set(true);
      const rawData = this.productForm.value;
      
      // Mapeo exhaustivo para la API de WooCommerce
      const wooPayload: any = {
        name: rawData.name,
        type: rawData.type,
        status: rawData.status,
        featured: rawData.featured,
        catalog_visibility: rawData.catalog_visibility,
        sku: rawData.sku,
        regular_price: String(rawData.regular_price),
        sale_price: rawData.sale_price ? String(rawData.sale_price) : '',
        description: rawData.description,
        short_description: rawData.short_description,
        manage_stock: rawData.manage_stock,
        stock_quantity: rawData.manage_stock ? rawData.stock_quantity : null,
        weight: rawData.weight,
        dimensions: rawData.dimensions,
        categories: this.categories
          .filter(c => c.selected)
          .map(c => ({ id: c.id })),
        images: rawData.image_url ? [{ src: rawData.image_url }] : []
      };

      const request = this.productId 
        ? this.wooService.updateProduct(this.productId, wooPayload)
        : this.wooService.createProduct(wooPayload);

      request.subscribe({
        next: (res) => {
          this.isSubmitting.set(false);
          this.toastService.show(this.productId ? '¡Producto actualizado!' : '¡Producto creado!');
          this.router.navigate(['/productos']); 
        },
        error: (err) => {
          this.isSubmitting.set(false);
          this.toastService.show('Error al conectar con WooCommerce', 'error');
          console.error('Error API:', err);
        }
      });
    }
  }

  toggleCategory(cat: any) {
    cat.selected = !cat.selected;
  }
}
