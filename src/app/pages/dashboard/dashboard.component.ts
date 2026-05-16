import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // Import CommonModule for ngClass and ngIf
import { RouterModule } from '@angular/router'; // Import RouterModule for routerLink and routerLinkActive

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule], // Add CommonModule and RouterModule here
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  isSidebarOpen: boolean = false; // Initial state of the sidebar

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
}
