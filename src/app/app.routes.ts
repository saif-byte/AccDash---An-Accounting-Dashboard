import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent: () => import('./pages/dashboard/dashboard.component').then(m => m.DashboardComponent) 
  },
  { 
    path: 'transactions', 
    loadComponent: () => import('./pages/transactions/transactions.component').then(m => m.TransactionsComponent) 
  },
  { 
    path: 'invoices', 
    loadComponent: () => import('./pages/invoices/invoices.component').then(m => m.InvoicesComponent) 
  },
  { 
    path: 'budget', 
    loadComponent: () => import('./pages/budget-planner/budget-planner.component').then(m => m.BudgetPlannerComponent) 
  },
  { 
    path: 'reports', 
    loadComponent: () => import('./pages/reports/reports.component').then(m => m.ReportsComponent) 
  },
  { 
    path: 'settings', 
    loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent) 
  },
];
