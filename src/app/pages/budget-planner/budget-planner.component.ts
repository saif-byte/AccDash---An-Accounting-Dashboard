import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CardComponent } from '../../components/card/card.component';

@Component({
  selector: 'app-budget-planner',
  standalone: true,
  imports: [CommonModule, MatProgressBarModule, MatButtonModule, MatIconModule, CardComponent],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Budget Planner</h1>
        <button mat-raised-button color="primary" class="!rounded-full">
          <mat-icon>edit</mat-icon> Edit Budget
        </button>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <app-card class="col-span-2">
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-6">Monthly Spending</h3>
          
          <div class="space-y-6">
            <div *ngFor="let category of budgets">
              <div class="flex justify-between mb-2">
                <span class="text-sm font-medium text-gray-700 dark:text-gray-300">{{category.name}}</span>
                <span class="text-sm font-medium" [ngClass]="getBudgetColor(category)">
                  {{category.spent | currency}} / {{category.limit | currency}}
                </span>
              </div>
              <mat-progress-bar 
                mode="determinate" 
                [value]="(category.spent / category.limit) * 100"
                [color]="getBudgetStatus(category)">
              </mat-progress-bar>
              <p *ngIf="category.spent > category.limit" class="text-xs text-red-500 mt-1 flex items-center">
                <mat-icon class="text-xs h-3 w-3 mr-1">warning</mat-icon> Over budget by {{category.spent - category.limit | currency}}
              </p>
            </div>
          </div>
        </app-card>

        <div class="space-y-6">
          <app-card>
            <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Total Budget</h3>
            <div class="flex items-center justify-center h-40 relative">
               <!-- Placeholder for a gauge chart or summary -->
               <div class="text-center">
                 <p class="text-3xl font-bold text-gray-900 dark:text-white">$4,250</p>
                 <p class="text-sm text-gray-500">of $5,000 limit</p>
               </div>
            </div>
            <p class="text-center text-sm text-gray-500 mt-4">You have spent 85% of your total budget.</p>
          </app-card>
        </div>
      </div>
    </div>
  `
})
export class BudgetPlannerComponent {
  budgets = [
    { name: 'Marketing', spent: 1200, limit: 1000 },
    { name: 'Software', spent: 450, limit: 500 },
    { name: 'Office Supplies', spent: 150, limit: 300 },
    { name: 'Travel', spent: 800, limit: 2000 },
    { name: 'Salaries', spent: 15000, limit: 15000 },
  ];

  getBudgetStatus(category: any): 'primary' | 'accent' | 'warn' {
    const percentage = category.spent / category.limit;
    if (percentage > 1) return 'warn';
    if (percentage > 0.8) return 'accent';
    return 'primary';
  }

  getBudgetColor(category: any): string {
     const percentage = category.spent / category.limit;
     if (percentage > 1) return 'text-red-600';
     if (percentage > 0.8) return 'text-yellow-600';
     return 'text-gray-500';
  }
}
