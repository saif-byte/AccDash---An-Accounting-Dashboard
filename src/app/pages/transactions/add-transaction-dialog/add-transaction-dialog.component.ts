import { Component, inject, Inject, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Transaction } from '../../../models/transaction.model';

@Component({
  selector: 'app-add-transaction-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule
  ],
  template: `
    <div class="bg-white dark:bg-dark-surface rounded-2xl">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white px-6 pt-6 pb-4">{{isEditMode ? 'Edit' : 'Add'}} Transaction</h2>
      <div class="px-6 pb-6">
        <form [formGroup]="transactionForm" class="flex flex-col gap-5">
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
            <input 
              type="text" 
              formControlName="description" 
              placeholder="e.g. Grocery Shopping"
              class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
            <span *ngIf="transactionForm.get('description')?.hasError('required') && transactionForm.get('description')?.touched" 
                  class="text-xs text-red-600 dark:text-red-400 mt-1 block">
              Description is required
            </span>
          </div>

          <div class="flex gap-4">
            <div class="w-1/2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Amount</label>
              <input 
                type="number" 
                formControlName="amount" 
                placeholder="0.00"
                step="0.01"
                class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
              <span *ngIf="transactionForm.get('amount')?.hasError('required') && transactionForm.get('amount')?.touched" 
                    class="text-xs text-red-600 dark:text-red-400 mt-1 block">
                Amount is required
              </span>
            </div>

            <div class="w-1/2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Date</label>
              <input 
                type="date" 
                formControlName="date"
                class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
              <span *ngIf="transactionForm.get('date')?.hasError('required') && transactionForm.get('date')?.touched" 
                    class="text-xs text-red-600 dark:text-red-400 mt-1 block">
                Date is required
              </span>
            </div>
          </div>

          <div class="flex gap-4">
            <div class="w-1/2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Type</label>
              <select 
                formControlName="type"
                class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              <span *ngIf="transactionForm.get('type')?.hasError('required') && transactionForm.get('type')?.touched" 
                    class="text-xs text-red-600 dark:text-red-400 mt-1 block">
                Type is required
              </span>
            </div>

            <div class="w-1/2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
              <select 
                formControlName="status"
                class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
                <option value="failed">Failed</option>
              </select>
              <span *ngIf="transactionForm.get('status')?.hasError('required') && transactionForm.get('status')?.touched" 
                    class="text-xs text-red-600 dark:text-red-400 mt-1 block">
                Status is required
              </span>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Category</label>
            <input 
              type="text" 
              formControlName="category" 
              placeholder="e.g. Food, Rent, Salary"
              class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
            <span *ngIf="transactionForm.get('category')?.hasError('required') && transactionForm.get('category')?.touched" 
                  class="text-xs text-red-600 dark:text-red-400 mt-1 block">
              Category is required
            </span>
          </div>

        </form>
      </div>
      <div class="flex justify-end gap-3 px-6 pb-8 pt-2">
        <button 
          mat-button 
          mat-dialog-close
          class="px-6 py-2.5 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-white/5 rounded-xl transition-all">
          Cancel
        </button>
        <button 
          mat-raised-button 
          color="primary" 
          [disabled]="transactionForm.invalid" 
          (click)="onSubmit()"
          class="!rounded-xl">
          Save Transaction
        </button>
      </div>
    </div>
  `
})
export class AddTransactionDialogComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<AddTransactionDialogComponent>);
  
  // Inject dialog data (will be null for add mode, transaction object for edit mode)
  data = inject<Transaction | null>(MAT_DIALOG_DATA, { optional: true });
  
  isEditMode = !!this.data;

  transactionForm = this.fb.group({
    description: [this.data?.description || '', Validators.required],
    amount: [this.data ? Math.abs(this.data.amount) : null, [Validators.required, Validators.min(0.01)]],
    date: [this.data ? this.formatDateForInput(this.data.date) : this.getTodayDateString(), Validators.required],
    type: [this.data?.type || 'expense', Validators.required],
    status: [this.data?.status || 'completed', Validators.required],
    category: [this.data?.category || '', Validators.required]
  });

  getTodayDateString(): string {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  formatDateForInput(dateString: string): string {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  onSubmit() {
    if (this.transactionForm.valid) {
      const formValue = this.transactionForm.value;
      const transaction: Partial<Transaction> = {
        id: this.data?.id || Math.random().toString(36).substring(2, 9), // Keep existing ID or generate new one
        description: formValue.description!,
        amount: formValue.type === 'expense' ? -Math.abs(formValue.amount!) : Math.abs(formValue.amount!),
        date: new Date(formValue.date!).toISOString(),
        type: formValue.type as 'income' | 'expense',
        status: formValue.status as 'completed' | 'pending' | 'failed',
        category: formValue.category!
      };
      this.dialogRef.close(transaction);
    }
  }
}
