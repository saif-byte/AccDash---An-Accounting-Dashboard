import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardComponent } from '../../components/card/card.component';
import { BaseChartDirective } from 'ng2-charts';
import { ChartConfiguration } from 'chart.js';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, CardComponent, BaseChartDirective],
  template: `
    <div class="space-y-6">
      <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Financial Reports</h1>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <app-card>
          <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Monthly Revenue</h3>
          <div class="h-64">
            <canvas baseChart
              [data]="barChartData"
              [options]="barChartOptions"
              [type]="'bar'">
            </canvas>
          </div>
        </app-card>

        <app-card>
           <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">Expense Distribution</h3>
           <div class="h-64">
             <canvas baseChart
              [data]="pieChartData"
              [type]="'pie'">
            </canvas>
           </div>
        </app-card>
      </div>
    </div>
  `
})
export class ReportsComponent {
  public barChartData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    datasets: [
      { data: [65, 59, 80, 81, 56, 55, 40], label: 'Revenue', backgroundColor: '#0ea5e9' },
      { data: [28, 48, 40, 19, 86, 27, 90], label: 'Expenses', backgroundColor: '#ef4444' }
    ]
  };

  public barChartOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
  };

  public pieChartData: ChartConfiguration<'pie'>['data'] = {
    labels: ['Sales', 'Marketing', 'Development', 'HR'],
    datasets: [ { data: [300, 500, 100, 200] } ]
  };
}
