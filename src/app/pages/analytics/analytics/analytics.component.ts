import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.css'
})
export class AnalyticsComponent {
  // KPIs Principales
  stats = signal([
    { label: 'Ventas del Día', value: '$124,500', trend: '+12.5%', icon: 'sales-day', color: 'emerald' },
    { label: 'Ventas del Mes', value: '$3,420,000', trend: '+8.2%', icon: 'sales-month', color: 'indigo' },
    { label: 'Pedidos Pendientes', value: '14', trend: 'Revisión', icon: 'orders-pending', color: 'amber' },
    { label: 'Clientes Nuevos', value: '124', trend: '+4', icon: 'users', color: 'blue' },
    { label: 'Productos Activos', value: '1,420', trend: 'Sincronizado', icon: 'box', color: 'slate' },
    { label: 'Stock Crítico', value: '8', trend: 'Alerta', icon: 'alert', color: 'rose' },
  ]);

  // Actividad Reciente
  recentActivity = signal([
    { id: '#4520', user: 'Juan Perez', action: 'Nuevo Pedido', time: 'hace 5 min', amount: '$45.000' },
    { id: '#4519', user: 'Maria Garcia', action: 'Pago Recibido', time: 'hace 12 min', amount: '$12.500' },
    { id: 'USR-89', user: 'Carlos Lopez', action: 'Nuevo Cliente', time: 'hace 45 min', amount: null },
    { id: '#4518', user: 'Ana Gomez', action: 'Pedido Cancelado', time: 'hace 1 hora', amount: '$8.200' },
  ]);

  // Insights Inteligentes
  insights = signal([
    { title: 'Producto Estrella', desc: 'La "Silla Ergonómica Pro" creció un 25% en ventas esta semana.', type: 'growth' },
    { title: 'Stock Crítico', desc: '3 variantes de "Escritorio Minimal" se agotarán en menos de 48hs.', type: 'alert' },
    { title: 'Oportunidad', desc: 'Hay 45 carritos abandonados. Considera enviar un cupón de descuento.', type: 'info' },
  ]);

  // Resumen Financiero
  finance = signal({
    income: '$4,250,000',
    expenses: '$2,100,000',
    profit: '$2,150,000',
    avgTicket: '$32,450',
    topCategory: 'Tecnología',
    bottomCategory: 'Muebles Exterior'
  });

  // Alertas
  alerts = signal([
    { text: '5 pedidos esperan preparación hace más de 24hs', severity: 'high' },
    { text: 'Caída de ventas detectada en categoría "Accesorios"', severity: 'medium' },
  ]);

  // Mock para el gráfico de barras (Ventas Mensuales)
  chartBars = [
    { month: 'Ene', height: '40%' },
    { month: 'Feb', height: '60%' },
    { month: 'Mar', height: '45%' },
    { month: 'Abr', height: '80%' },
    { month: 'May', height: '95%' },
    { month: 'Jun', height: '70%' },
  ];

  // Datos de Predicción de Stock
  stockPrediction = signal({
    product: 'Silla Ergonómica Pro',
    currentStock: 15,
    estimatedDays: 12,
    recommendedOrder: 30,
    confidence: '94%',
    status: 'warning' // 'success', 'warning', 'critical'
  });

  // Datos de Rendimiento de Salidas
  salesPerformance = signal({
    top: [
      { name: 'Teclado Mecánico RGB', sales: 145, trend: '+12%' },
      { name: 'Monitor 4K 27"', sales: 98, trend: '+5%' },
      { name: 'Mouse Gamer Wireless', sales: 87, trend: '+8%' }
    ],
    bottom: [
      { name: 'Cable HDMI 1m', sales: 2, trend: '-15%' },
      { name: 'Adaptador USB-C Viejo', sales: 1, trend: '-20%' },
      { name: 'Funda Tablet 2018', sales: 0, trend: '0%' }
    ]
  });

  onProductSelect(event: Event) {
    const select = event.target as HTMLSelectElement;
    console.log('Cambiando predicción para:', select.value);
    // Aquí conectarías con un servicio para actualizar stockPrediction()
  }
}
