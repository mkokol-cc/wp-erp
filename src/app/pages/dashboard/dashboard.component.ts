import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule for ngClass and ngIf
import { RouterModule, Router, NavigationEnd } from '@angular/router'; // Import RouterModule for routerLink and routerLinkActive
import { filter, map, startWith } from 'rxjs/operators';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule], // Add CommonModule and RouterModule here
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private router = inject(Router);
  isSidebarOpen: boolean = window.innerWidth >= 768; // Abierta en escritorio, cerrada en móvil por defecto
  
  // Datos del plan (pueden venir de un servicio de autenticación luego)
  currentPlan = 'Estándar';
  planExpiry = '20 May 2026';

  // Lógica de Breadcrumbs Reactivos
  breadcrumb$ = this.router.events.pipe(
    filter(event => event instanceof NavigationEnd),
    map(() => this.router.url),
    startWith(this.router.url),
    map(url => {
      const path = url.split('?')[0]; // Ignorar parámetros de búsqueda
      const parts = path.split('/').filter(p => p);
      if (parts.length === 0) return 'Inicio';
      
      const lastPart = parts[parts.length - 1];
      const labelMap: Record<string, string> = {
        'productos': 'Gestión de Productos',
        'pedidos': 'Listado de Pedidos',
        'clientes': 'Directorio de Clientes',
        'asistente': 'Asistente IA',
        'reportes': 'Reportes Inteligentes',
        'usuarios': 'Gestión de Usuarios',
        'caja': 'Contabilidad y Caja',
        'nuevo': 'Crear Nuevo',
        'editar': 'Modificar Registro',
        'home': 'Mi Negocio',
        'configuracion': 'Ajustes del Sistema'
      };
      return labelMap[lastPart] || lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
    })
  );

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebarOnMobile() {
    if (window.innerWidth < 768) {
      this.isSidebarOpen = false;
    }
  }

  logout() {
    // Aquí iría la lógica de borrar tokens
    console.log('Cerrando sesión...');
    this.router.navigate(['/login']);
  }
}
