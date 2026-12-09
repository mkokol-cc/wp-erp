# EVIDENCE — wp-erp

Evidencia técnica extraída por inspección remota (GitHub API) sin clonado local del repositorio.

## Archivos y artefactos clave
- `angular.json` — Archivo relevante de implementación/configuración.
- `package.json` — Manifiesto Node/Angular: dependencias y scripts.
- `tsconfig.json` — Archivo relevante de implementación/configuración.
- `README.md` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-analytics-customer.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-category.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-dimensions.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-meta-data.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-order-billing.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-order-line-item.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-order-list-params.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-order-shipping.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-order.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-product-attribute.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-product-image.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-product-list-params.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-product-status.type.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-product-type.type.ts` — Archivo relevante de implementación/configuración.
- `src/app/model/woo-product.ts` — Archivo relevante de implementación/configuración.
- `src/app/services/confirm.service.ts` — Archivo relevante de implementación/configuración.
- `src/app/services/loading.service.ts` — Archivo relevante de implementación/configuración.
- `src/app/services/toast.service.ts` — Archivo relevante de implementación/configuración.
- `src/app/services/woocommerce-customers.service.ts` — Archivo relevante de implementación/configuración.
- `src/app/services/woocommerce-order.service.ts` — Archivo relevante de implementación/configuración.
- `src/app/services/woocommerce.service.ts` — Archivo relevante de implementación/configuración.

## Rutas frontend detectadas (muestra)
- `` (src/app/app.routes.ts)
- `home` (src/app/app.routes.ts)
- `productos` (src/app/app.routes.ts)
- `productos/nuevo` (src/app/app.routes.ts)
- `productos/editar/:id` (src/app/app.routes.ts)
- `pedidos` (src/app/app.routes.ts)
- `pedidos/nuevo` (src/app/app.routes.ts)
- `pedidos/editar/:id` (src/app/app.routes.ts)
- `asistente` (src/app/app.routes.ts)
- `clientes` (src/app/app.routes.ts)
- `configuracion` (src/app/app.routes.ts)
- `usuarios` (src/app/app.routes.ts)
- `caja` (src/app/app.routes.ts)
- `reportes` (src/app/app.routes.ts)
- `punto-venta` (src/app/app.routes.ts)
- `**` (src/app/app.routes.ts)

## Señales técnicas (búsqueda en código)
- **Integraciones:**
  - `src/app/services/woocommerce-customers.service.ts:11` — `export class WoocommerceCustomersService {`
  - `src/app/services/woocommerce-order.service.ts:19` — `export class WoocommerceOrderService {`
  - `src/app/services/woocommerce.service.ts:11` — `export class WoocommerceService {`
  - `src/app/pages/assistant/assistant.component.ts:58` — `content: `He analizado tu consulta sobre "${query}". Según los datos de WooCommerce, el sistema está operando con normalidade y he detectado una tendencia posit`
  - `src/app/pages/customers/customers.component.ts:5` — `import { WoocommerceCustomersService } from '../../services/woocommerce-customers.service';`
- **Testing:**
  - `src/app/services/woocommerce-customers.service.ts:15` — `private api = environment.apiUrl.split('/wc/v3')[0];`
  - `src/app/pages/customers/customers.component.ts:29` — `ngOnInit() {`
  - `src/app/pages/dashboard/dashboard.component.ts:27` — `const path = url.split('?')[0]; // Ignorar parámetros de búsqueda`
  - `src/app/pages/dashboard/dashboard.component.ts:28` — `const parts = path.split('/').filter(p => p);`
  - `src/app/pages/orders/create/create.component.html:14` — `<form [formGroup]="orderForm" (ngSubmit)="onSubmit()" class="grid grid-cols-1 lg:grid-cols-3 gap-8">`
- **CI/CD:**
  - `src/app/model/woo-analytics-customer.ts:6` — `username: string;`
  - `src/app/model/woo-analytics-customer.ts:8` — `name: string;`
  - `src/app/model/woo-analytics-customer.ts:10` — `first_name: string;`
  - `src/app/model/woo-analytics-customer.ts:12` — `last_name: string;`
  - `src/app/model/woo-product-attribute.ts:4` — `name: string;`

## Nota de trazabilidad
Las conclusiones del TECHNICAL_PROFILE se basan en los archivos listados arriba y en la metadata de GitHub (commits, lenguajes, árbol). No se ejecutó el proyecto ni se realizaron pruebas en runtime.
