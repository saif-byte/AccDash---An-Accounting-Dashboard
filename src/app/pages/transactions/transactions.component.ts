import { Component, inject, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatChipsModule } from '@angular/material/chips';
import { TransactionService } from '../../services/transaction.service';
import { Transaction } from '../../models/transaction.model';
import { CardComponent } from '../../components/card/card.component';
import { AddTransactionDialogComponent } from './add-transaction-dialog/add-transaction-dialog.component';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [
    CommonModule, 
    MatTableModule, 
    MatPaginatorModule, 
    MatSortModule, 
    MatDialogModule,
    MatIconModule, 
    MatButtonModule,
    MatChipsModule,
    CardComponent
  ],
  template: `
    <div class="space-y-6">
      <div class="flex justify-between items-center mb-2">
        <h1 class="text-2xl font-bold text-gray-900 dark:text-white">Transactions</h1>
        <button mat-raised-button color="primary" class="!rounded-full" (click)="openAddTransactionDialog()">
          <mat-icon>add</mat-icon> Add Transaction
        </button>
      </div>

      <app-card>
        <div class="relative w-full max-w-md mb-6">
          <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <mat-icon class="text-gray-400 text-lg h-5 w-5 leading-5">search</mat-icon>
          </div>
          <input 
            type="text" 
            (keyup)="applyFilter($event)" 
            placeholder="Search transactions..." 
            class="block w-full pl-10 pr-3 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl leading-5 bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent sm:text-sm transition-all duration-200"
            #input
          >
        </div>

        <div class="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
          <table mat-table [dataSource]="dataSource" matSort class="modern-table">
            
            <!-- Date Column -->
            <ng-container matColumnDef="date">
              <th mat-header-cell *matHeaderCellDef mat-sort-header> Date </th>
              <td mat-cell *matCellDef="let row" class="font-medium text-gray-900 dark:text-gray-900"> {{row.date | date:'mediumDate'}} </td>
            </ng-container>

            <!-- Description Column -->
            <ng-container matColumnDef="description">
              <th mat-header-cell *matHeaderCellDef mat-sort-header> Description </th>
              <td mat-cell *matCellDef="let row"> 
                <div class="flex flex-col">
                  <span class="font-semibold text-gray-900 dark:text-gray-900">{{row.description}}</span>
                  <span class="text-xs text-gray-500 dark:text-gray-600 mt-0.5">{{row.category}}</span>
                </div>
              </td>
            </ng-container>

            <!-- Status Column -->
            <ng-container matColumnDef="status">
              <th mat-header-cell *matHeaderCellDef mat-sort-header> Status </th>
              <td mat-cell *matCellDef="let row">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize"
                  [ngClass]="{
                    'bg-green-100 text-green-800 dark:bg-green-500 dark:text-white': row.status === 'completed',
                    'bg-yellow-100 text-yellow-800 dark:bg-yellow-500 dark:text-white': row.status === 'pending',
                    'bg-red-100 text-red-800 dark:bg-red-500 dark:text-white': row.status === 'failed'
                  }">
                  <span class="w-1.5 h-1.5 rounded-full mr-1.5" 
                    [ngClass]="{
                      'bg-green-600 dark:bg-white': row.status === 'completed',
                      'bg-yellow-600 dark:bg-white': row.status === 'pending',
                      'bg-red-600 dark:bg-white': row.status === 'failed'
                    }"></span>
                  {{row.status}}
                </span>
              </td>
            </ng-container>

            <!-- Amount Column -->
            <ng-container matColumnDef="amount">
              <th mat-header-cell *matHeaderCellDef mat-sort-header class="text-right"> Amount </th>
              <td mat-cell *matCellDef="let row" class="text-right font-semibold" 
                  [class.text-gray-900]="row.amount > 0" 
                  [class.dark:text-white]="row.amount > 0"
                  [class.text-red-600]="row.amount < 0"
                  [class.dark:text-red-400]="row.amount < 0">
                {{row.amount | currency}}
              </td>
            </ng-container>

            <!-- Actions Column -->
            <ng-container matColumnDef="actions">
              <th mat-header-cell *matHeaderCellDef class="w-20 text-center"> </th>
              <td mat-cell *matCellDef="let row" class="text-center">
                <button mat-icon-button (click)="openEditTransactionDialog(row); $event.stopPropagation()" class="text-gray-400 hover:text-primary-600 transition-colors">
                  <mat-icon class="scale-75">edit</mat-icon>
                </button>
              </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;" class="transition-colors cursor-pointer"></tr>

            <!-- Row shown when there is no matching data. -->
            <tr class="mat-row" *matNoDataRow>
              <td class="mat-cell text-center py-8 text-gray-500" colspan="5">
                No transactions found matching "{{input.value}}"
              </td>
            </tr>
          </table>

          <mat-paginator [pageSizeOptions]="[5, 10, 25, 100]" aria-label="Select page of transactions"></mat-paginator>
        </div>
      </app-card>
    </div>
  `
})
export class TransactionsComponent implements OnInit {
  displayedColumns: string[] = ['date', 'description', 'status', 'amount', 'actions'];
  dataSource!: MatTableDataSource<Transaction>;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private transactionService = inject(TransactionService);
  private dialog = inject(MatDialog);

  ngOnInit() {
    this.transactionService.getTransactions().subscribe(data => {
      this.dataSource = new MatTableDataSource(data);
      this.dataSource.paginator = this.paginator;
      this.dataSource.sort = this.sort;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  openAddTransactionDialog() {
    const dialogRef = this.dialog.open(AddTransactionDialogComponent, {
      width: '600px',
      disableClose: false
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Add the new transaction to the data source
        const currentData = this.dataSource.data;
        this.dataSource.data = [result as Transaction, ...currentData];
        
        // Optionally, you can also call the service to persist it
        this.transactionService.addTransaction(result as Transaction).subscribe();
      }
    });
  }

  openEditTransactionDialog(transaction: Transaction) {
    const dialogRef = this.dialog.open(AddTransactionDialogComponent, {
      width: '600px',
      disableClose: false,
      data: transaction
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        // Update the transaction in the data source
        const currentData = this.dataSource.data;
        const index = currentData.findIndex(t => t.id === result.id);
        if (index !== -1) {
          currentData[index] = result as Transaction;
          this.dataSource.data = [...currentData]; // Trigger change detection
        }
        
        // Optionally, you can also call the service to persist the update
        this.transactionService.addTransaction(result as Transaction).subscribe();
      }
    });
  }
}
