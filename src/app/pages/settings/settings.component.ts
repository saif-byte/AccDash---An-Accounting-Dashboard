import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';

import { CardComponent } from '../../components/card/card.component';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, MatSlideToggleModule, MatButtonModule, CardComponent],
  template: `
    <div class="space-y-6">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <app-card>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Appearance</h3>
          
          <div class="flex items-center justify-between py-4 border-b border-gray-100 dark:border-gray-700">
             <div>
               <p class="font-medium text-gray-900 dark:text-white">Dark Mode</p>
               <p class="text-sm text-gray-500">Toggle dark theme for the application</p>
             </div>
             <mat-slide-toggle 
                [checked]="themeService.darkMode()" 
                (change)="themeService.toggleTheme()"
                color="primary">
             </mat-slide-toggle>
          </div>

          <div class="flex items-center justify-between py-4">
             <div>
               <p class="font-medium text-gray-900 dark:text-white">Compact Mode</p>
               <p class="text-sm text-gray-500">Reduce padding and font sizes</p>
             </div>
             <mat-slide-toggle color="primary"></mat-slide-toggle>
          </div>
        </app-card>

        <app-card>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Profile Settings</h3>
          
          <form class="space-y-4">
            <div class="grid grid-cols-2 gap-4">
              <div class="space-y-1">
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
                <input type="text" value="Saifullah" class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
              </div>
              <div class="space-y-1">
                <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
                <input type="text" value="Khan" class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
              </div>
            </div>
            
            <div class="space-y-1">
              <label class="text-sm font-medium text-gray-700 dark:text-gray-300">Email Address</label>
              <input type="email" value="saif4rmkhan@gmail.com" class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
            </div>

            <div class="flex justify-end">
              <button mat-raised-button color="primary">Save Changes</button>
            </div>
          </form>
        </app-card>
      </div>
    </div>
  `
})
export class SettingsComponent {
  themeService = inject(ThemeService);
}
