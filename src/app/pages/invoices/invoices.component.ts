import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { CardComponent } from '../../components/card/card.component';
import { InvoiceService } from '../../services/invoice.service';
import { Invoice } from '../../models/invoice.model';
import { MatMenuModule } from '@angular/material/menu';
import { AddInvoiceDialogComponent } from './add-invoice-dialog/add-invoice-dialog.component';

@Component({
  selector: 'app-invoices',
  standalone: true,
  imports: [
    CommonModule, 
    MatButtonModule, 
    MatIconModule, 
    MatTabsModule, 
    MatTableModule, 
    CardComponent, 
    MatMenuModule,
    MatDialogModule
  ],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Invoices</h1>
        <button mat-raised-button color="primary" class="!rounded-full" (click)="openCreateInvoiceDialog()">
          <mat-icon>add</mat-icon> Create Invoice
        </button>
      </div>

      <mat-tab-group animationDuration="0ms" class="bg-white dark:bg-dark-surface rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
        <mat-tab label="All Invoices">
          <ng-container *ngTemplateOutlet="invoiceList; context: { $implicit: invoices }"></ng-container>
        </mat-tab>
        <mat-tab label="Paid">
           <ng-container *ngTemplateOutlet="invoiceList; context: { $implicit: getInvoicesByStatus('paid') }"></ng-container>
        </mat-tab>
        <mat-tab label="Unpaid">
           <ng-container *ngTemplateOutlet="invoiceList; context: { $implicit: getInvoicesByStatus('unpaid') }"></ng-container>
        </mat-tab>
        <mat-tab label="Overdue">
           <ng-container *ngTemplateOutlet="invoiceList; context: { $implicit: getInvoicesByStatus('overdue') }"></ng-container>
        </mat-tab>
      </mat-tab-group>

      <ng-template #invoiceList let-items>
        <div class="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
          <table mat-table [dataSource]="items" class="modern-table">
            
            <!-- Client Column -->
            <ng-container matColumnDef="client">
              <th mat-header-cell *matHeaderCellDef> Client </th>
              <td mat-cell *matCellDef="let row">
                <div class="flex flex-col">
                  <span class="font-semibold text-gray-900 dark:text-gray-900">{{row.client}}</span>
                  <span class="text-xs text-gray-500 dark:text-gray-600 mt-0.5">Invoice #{{row.id}}</span>
                </div>
              </td>
            </ng-container>

            <!-- Due Date Column -->
            <ng-container matColumnDef="dueDate">
              <th mat-header-cell *matHeaderCellDef> Due Date </th>
              <td mat-cell *matCellDef="let row" class="text-gray-500 dark:text-gray-600"> {{row.dueDate | date}} </td>
            </ng-container>

            <!-- Amount Column -->
            <ng-container matColumnDef="amount">
              <th mat-header-cell *matHeaderCellDef class="text-right"> Amount </th>
              <td mat-cell *matCellDef="let row" class="text-right font-medium text-gray-900 dark:text-gray-900"> {{row.amount | currency}} </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef> Status </th>
              <td mat-cell *matCellDef="let row">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize"
                    [ngClass]="{
                      'bg-green-100 text-green-800 dark:bg-green-500 dark:text-white': row.status === 'paid',
                      'bg-blue-100 text-blue-800 dark:bg-blue-500 dark:text-white': row.status === 'unpaid',
                      'bg-red-100 text-red-800 dark:bg-red-500 dark:text-white': row.status === 'overdue'
                    }">
                    <span class="w-1.5 h-1.5 rounded-full mr-1.5" 
                      [ngClass]="{
                        'bg-green-600 dark:bg-white': row.status === 'paid',
                        'bg-blue-600 dark:bg-white': row.status === 'unpaid',
                        'bg-red-600 dark:bg-white': row.status === 'overdue'
                      }"></span>
                    {{row.status}}
                </span>
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef class="w-20 text-center"> </th>
              <td mat-cell *matCellDef="let row" class="text-center">
                <button mat-icon-button [matMenuTriggerFor]="menu" (click)="$event.stopPropagation()" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                  <mat-icon>more_vert</mat-icon>
                </button>
                <mat-menu #menu="matMenu">
                  <button mat-menu-item>View Details</button>
                  <button mat-menu-item>Download PDF</button>
                  <button mat-menu-item class="text-red-600" (click)="deleteInvoice(row.id)">Delete</button>
                </mat-menu>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer"></tr>

            <!-- No Data Row -->
            <tr class="mat-row" *matNoDataRow>
              <td class="mat-cell text-center py-8 text-gray-500" [attr.colspan]="displayedColumns.length">
                No invoices found.
              </td>
            </tr>
          </table>
        </div>
      </ng-template>
    </div>
  `
})
export class InvoicesComponent implements OnInit {
  displayedColumns: string[] = ['client', 'dueDate', 'amount', 'status', 'actions'];
  invoices: Invoice[] = [];
  private invoiceService = inject(InvoiceService);
  private dialog = inject(MatDialog);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit() {
    this.invoiceService.getInvoices().subscribe(data => this.invoices = data);
  }

  getInvoicesByStatus(status: string): Invoice[] {
    return this.invoices.filter(inv => inv.status === status);
  }

  openCreateInvoiceDialog() {
    const dialogRef = this.dialog.open(AddInvoiceDialogComponent, {
      width: '600px',
      panelClass: 'custom-dialog-container'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.invoiceService.createInvoice(result).subscribe(newInvoice => {
          this.invoices = [newInvoice, ...this.invoices];
          this.cdr.detectChanges();
        });
      }
    });
  }

  deleteInvoice(id: string) {
    console.log('Attempting to delete invoice with ID:', id);
      this.invoiceService.deleteInvoice(id).subscribe(() => {
        console.log('Delete confirmed for ID:', id);
        const initialLength = this.invoices.length;
        // Use String() comparison to handle potential number/string mismatches in mock data
        this.invoices = this.invoices.filter(inv => String(inv.id) !== String(id));
        console.log('Invoices count:', initialLength, '->', this.invoices.length);
        
        // Force change detection and table update
        this.invoices = [...this.invoices]; 
        this.cdr.detectChanges();
      });
  }
}
