import { Component, Input, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule, MatIconModule],
  template: `
    <aside 
      class="fixed top-0 left-0 z-30 h-screen w-64 bg-dark-bg text-white flex flex-col transition-transform duration-300 ease-in-out"
      [class.-translate-x-full]="!isOpen && !isLargeScreen"
      [class.translate-x-0]="isOpen || isLargeScreen">
      <!-- Logo -->
      <div class="h-16 flex items-center justify-between px-6 border-b border-gray-700">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-lg">A</span>
          </div>
          <span class="text-xl font-bold">AccDash</span>
        </div>
        
        <!-- Close button for mobile -->
        <button 
          class="lg:hidden text-gray-400 hover:text-white"
          (click)="closeSidebar.emit()">
          <mat-icon>close</mat-icon>
        </button>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 px-4 space-y-2 mt-4">
        <a *ngFor="let item of navItems" 
           [routerLink]="item.route" 
           routerLinkActive="bg-primary-500 shadow-lg shadow-primary-500/30 !text-white active"
           class="flex items-center space-x-4 px-4 py-3.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-200 group"
           (click)="onNavItemClick()">
          <mat-icon class="group-[.active]:text-white transition-colors">{{item.icon}}</mat-icon>
          <span class="font-medium">{{item.label}}</span>
        </a>
      </nav>

      <!-- User Profile -->
      <div class="p-4 border-t border-gray-700">
        <div class="flex items-center space-x-3 px-4 py-3 rounded-xl bg-white/5">
          <div class="w-10 h-10 rounded-full bg-primary-500 flex items-center justify-center">
            <span class="text-white font-semibold">SK</span>
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-sm font-medium text-white truncate">Saifullah Khan</p>
            <p class="text-xs text-gray-400 truncate">saif4rmkhan&#64;gmail.com</p>
          </div>
        </div>
      </div>
    </aside>
  `
})
export class SidebarComponent {
  @Input() isOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  isLargeScreen = false;

  navItems = [
    { icon: 'dashboard', label: 'Dashboard', route: '/dashboard' },
    { icon: 'receipt_long', label: 'Transactions', route: '/transactions' },
    { icon: 'description', label: 'Invoices', route: '/invoices' },
    { icon: 'account_balance_wallet', label: 'My Wallets', route: '/budget' },
    { icon: 'settings', label: 'Settings', route: '/settings' }
  ];

  @HostListener('window:resize', ['$event'])
  onResize() {
    this.checkScreenSize();
  }

  ngOnInit() {
    this.checkScreenSize();
  }

  checkScreenSize() {
    this.isLargeScreen = window.innerWidth >= 1024;
  }

  onNavItemClick() {
    // Close sidebar on mobile when a nav item is clicked
    if (!this.isLargeScreen) {
      this.closeSidebar.emit();
    }
  }
}
