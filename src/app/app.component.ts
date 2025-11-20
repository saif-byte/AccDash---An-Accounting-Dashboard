import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SidebarComponent, NavbarComponent, CommonModule],
  template: `
    <div class="flex h-screen bg-gray-50 dark:bg-dark-bg transition-colors duration-300">
      <!-- Mobile Overlay -->
      <div 
        *ngIf="isSidebarOpen" 
        class="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
        (click)="toggleSidebar()">
      </div>
      
      <!-- Sidebar -->
      <app-sidebar 
        [isOpen]="isSidebarOpen"
        (closeSidebar)="closeSidebar()">
      </app-sidebar>
      
      <!-- Main Content -->
      <div class="flex-1 flex flex-col overflow-hidden lg:ml-64 relative">
        <app-navbar (toggleSidebar)="toggleSidebar()"></app-navbar>
        
        <main class="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 bg-background-light dark:bg-dark-bg scroll-smooth">
          <router-outlet></router-outlet>
        </main>
      </div>
    </div>
  `
})
export class AppComponent {
  title = 'accounting-dashboard';
  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  closeSidebar() {
    this.isSidebarOpen = false;
  }
}
