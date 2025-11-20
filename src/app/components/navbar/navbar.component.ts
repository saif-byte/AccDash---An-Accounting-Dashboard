import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, MatIconModule, MatButtonModule, MatMenuModule, MatBadgeModule],
  template: `
    <header class="h-16 bg-white dark:bg-dark-surface border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 md:px-6 transition-colors duration-300 sticky top-0 z-10">
      <div class="flex items-center space-x-4">
        <!-- Hamburger Menu for Mobile -->
        <div class="lg:hidden">
          <button mat-icon-button class="text-gray-500 dark:text-gray-400" (click)="toggleSidebar.emit()">
            <mat-icon>menu</mat-icon>
          </button>
        </div>
        
        <h2 class="text-lg font-semibold text-gray-800 dark:text-white">Overview</h2>
      </div>

      <div class="flex items-center space-x-4">
        <button mat-icon-button [matMenuTriggerFor]="notificationMenu" class="text-gray-500 dark:text-gray-400">
          <mat-icon [matBadge]="notifications.length" matBadgeColor="warn" [matBadgeHidden]="notifications.length === 0">notifications</mat-icon>
        </button>
        
        <mat-menu #notificationMenu="matMenu" class="notification-menu" xPosition="before">
          <div class="px-4 py-3 border-b border-gray-200 dark:border-gray-700">
            <h3 class="text-sm font-semibold text-gray-900 dark:text-white">Notifications</h3>
          </div>
          
          <div class="max-h-96 overflow-y-auto overflow-x-hidden">
            <div *ngFor="let notification of notifications" class="notification-item px-4 py-3 hover:bg-gray-50 dark:hover:bg-white/5 cursor-pointer border-b border-gray-100 dark:border-gray-800 last:border-b-0">
              <div class="flex items-start space-x-3">
                <div class="flex-shrink-0 mt-0.5">
                  <div class="w-10 h-10 rounded-full flex items-center justify-center"
                       [ngClass]="{
                         'bg-blue-100 dark:bg-blue-900/30': notification.type === 'info',
                         'bg-green-100 dark:bg-green-900/30': notification.type === 'success',
                         'bg-yellow-100 dark:bg-yellow-900/30': notification.type === 'warning',
                         'bg-red-100 dark:bg-red-900/30': notification.type === 'error'
                       }">
                    <mat-icon class="!text-xl !leading-none"
                              [ngClass]="{
                                'text-blue-600 dark:text-blue-400': notification.type === 'info',
                                'text-green-600 dark:text-green-400': notification.type === 'success',
                                'text-yellow-600 dark:text-yellow-400': notification.type === 'warning',
                                'text-red-600 dark:text-red-400': notification.type === 'error'
                              }">{{notification.icon}}</mat-icon>
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <p class="text-sm font-semibold text-gray-900 dark:text-white mb-1">{{notification.title}}</p>
                  <p class="text-xs text-gray-600 dark:text-gray-400 leading-relaxed">{{notification.message}}</p>
                  <p class="text-xs text-gray-400 dark:text-gray-500 mt-1.5">{{notification.time}}</p>
                </div>
              </div>
            </div>
            
            <div *ngIf="notifications.length === 0" class="px-4 py-8 text-center">
              <mat-icon class="text-gray-400 text-4xl mb-2">notifications_none</mat-icon>
              <p class="text-sm text-gray-500 dark:text-gray-400">No new notifications</p>
            </div>
          </div>
          
          <div class="px-4 py-3 border-t border-gray-200 dark:border-gray-700" *ngIf="notifications.length > 0">
            <button class="text-sm text-primary-500 hover:text-primary-600 font-medium w-full text-center">
              View all notifications
            </button>
          </div>
        </mat-menu>
        
        <!-- Profile info removed as per request -->
      </div>

    </header>
  `,
  styles: [`
    ::ng-deep .notification-menu {
      &.mat-mdc-menu-panel {
        max-width: none !important;
        overflow: visible !important;
      }
      
      .mat-mdc-menu-content {
        padding: 0 !important;
        width: 420px;
        max-width: 90vw;
        overflow-x: hidden !important;
      }
    }
    
    ::ng-deep .dark .notification-menu {
      &.mat-mdc-menu-panel {
        background-color: #2D2D2D;
      }
      
      .mat-mdc-menu-content {
        background-color: #2D2D2D;
      }
    }
  `]
})
export class NavbarComponent {
  @Output() toggleSidebar = new EventEmitter<void>();
  
  notifications = [
    {
      id: 1,
      type: 'success',
      icon: 'check_circle',
      title: 'Payment Received',
      message: 'Payment of $5,000 from Acme Corp has been received',
      time: '5 minutes ago',
      read: false
    },
    {
      id: 2,
      type: 'warning',
      icon: 'warning',
      title: 'Invoice Overdue',
      message: 'Invoice #002 from Globex Inc is now overdue',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      type: 'info',
      icon: 'info',
      title: 'New Transaction',
      message: 'A new transaction of $1,500 has been added',
      time: '3 hours ago',
      read: false
    }
  ];
}
