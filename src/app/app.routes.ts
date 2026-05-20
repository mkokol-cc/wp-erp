import { Routes } from '@angular/router';
import { ListComponent as ListProduct} from './pages/products/list/list.component';
import { CreateComponent, CreateComponent as CreateProduct} from './pages/products/create/create.component';
import { ListComponent as ListOrder} from './pages/orders/list/list.component';
import { CreateComponent as CreateOrder} from './pages/orders/create/create.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AnalyticsComponent } from './pages/analytics/analytics/analytics.component';
import { AssistantComponent } from './pages/assistant/assistant.component';
import { PointOfSaleComponent } from './pages/point-of-sale/point-of-sale.component';
import { CustomersComponent } from './pages/customers/customers.component';

export const routes: Routes = [
    {
        path: '', 
        component: DashboardComponent,
        children: [
            { path: 'home', component: AnalyticsComponent, pathMatch: 'full'},
            { path: 'productos', component: ListProduct },
            { path: 'productos/nuevo', component: CreateProduct },
            { path: 'productos/editar/:id', component: CreateComponent },
            { path: 'pedidos', component: ListOrder },
            { path: 'pedidos/nuevo', component: CreateOrder },
            { path: 'pedidos/editar/:id', component: CreateOrder },
            { path: 'asistente', component: AssistantComponent },
            { path: 'clientes', component: CustomersComponent },
        ]
    },
    {
        path: 'punto-venta',
        component: PointOfSaleComponent,
    },
    {
        path: '**',
        redirectTo: 'home',
        pathMatch: 'full'
    }
];
