import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { CardComponent } from '../../components/card/card.component';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration, ChartOptions } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatIconModule, CardComponent, BaseChartDirective],
  template: `
    <div class="space-y-6">
      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <app-card *ngFor="let stat of stats">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm font-medium text-gray-500 dark:text-gray-400">{{stat.label}}</p>
              <h3 class="text-2xl font-bold text-gray-900 dark:text-white mt-1">{{stat.value}}</h3>
              <div class="flex items-center mt-2 text-sm" [ngClass]="stat.trend > 0 ? 'text-green-600' : 'text-red-600'">
                <mat-icon class="text-base h-4 w-4 mr-1">{{stat.trend > 0 ? 'arrow_upward' : 'arrow_downward'}}</mat-icon>
                <span>{{stat.trend}}% from last month</span>
              </div>
            </div>
            <div class="p-3 rounded-lg" [ngClass]="stat.bgClass">
              <mat-icon [class]="stat.textClass">{{stat.icon}}</mat-icon>
            </div>
          </div>
        </app-card>
      </div>

      <!-- Charts Section -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <app-card>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue vs Expenses</h3>
          <div class="h-64">
            <canvas baseChart
              [data]="lineChartData"
              [options]="lineChartOptions"
              [type]="'line'">
            </canvas>
          </div>
        </app-card>

        <app-card>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expense Breakdown</h3>
          <div class="h-64 flex justify-center">
             <canvas baseChart
              [data]="doughnutChartData"
              [type]="'doughnut'">
            </canvas>
          </div>
        </app-card>
      </div>
    </div>
  `
})
export class DashboardComponent {
  stats = [
    { label: 'Total Revenue', value: '$54,230', trend: 12.5, icon: 'attach_money', bgClass: 'bg-green-100 dark:bg-green-900/30', textClass: 'text-green-600 dark:text-green-400' },
    { label: 'Total Expenses', value: '$12,450', trend: -2.4, icon: 'money_off', bgClass: 'bg-red-100 dark:bg-red-900/30', textClass: 'text-red-600 dark:text-red-400' },
    { label: 'Net Profit', value: '$41,780', trend: 8.2, icon: 'trending_up', bgClass: 'bg-blue-100 dark:bg-blue-900/30', textClass: 'text-blue-600 dark:text-blue-400' },
    { label: 'Cash Flow', value: '$32,000', trend: 5.1, icon: 'account_balance', bgClass: 'bg-purple-100 dark:bg-purple-900/30', textClass: 'text-purple-600 dark:text-purple-400' },
  ];

  public lineChartData: ChartConfiguration<'line'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      {
        data: [65, 59, 80, 81, 56, 55, 40],
        label: 'Revenue',
        fill: true,
        tension: 0.5,
        borderColor: '#0ea5e9',
        backgroundColor: 'rgba(14, 165, 233, 0.2)'
      },
      {
        data: [28, 48, 40, 19, 86, 27, 90],
        label: 'Expenses',
        fill: true,
        tension: 0.5,
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.2)'
      }
    ]
  };

  public lineChartOptions: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: true },
    }
  };

  public doughnutChartData: ChartConfiguration<'doughnut'>['data'] = {
    labels: ['Operations', 'Marketing', 'Salaries', 'Software'],
    datasets: [
      { 
        data: [350, 450, 100, 150],
        backgroundColor: ['#3b82f6', '#10b981', '#f59e0b', '#6366f1']
      }
    ]
  };
}
