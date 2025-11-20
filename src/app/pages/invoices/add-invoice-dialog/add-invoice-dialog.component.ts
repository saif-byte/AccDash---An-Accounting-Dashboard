import { Component, inject, Inject, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { Invoice } from '../../../models/invoice.model';

@Component({
  selector: 'app-add-invoice-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatButtonModule
  ],
  template: `
    <div class="bg-white dark:bg-dark-surface rounded-2xl">
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white px-6 pt-6 pb-4">{{isEditMode ? 'Edit' : 'Create'}} Invoice</h2>
      <div class="px-6 pb-6">
        <form [formGroup]="invoiceForm" class="flex flex-col gap-5">
          
          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Client Name</label>
            <input 
              type="text" 
              formControlName="client" 
              placeholder="e.g. Acme Corp"
              class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
            <span *ngIf="invoiceForm.get('client')?.hasError('required') && invoiceForm.get('client')?.touched" 
                  class="text-xs text-red-600 dark:text-red-400 mt-1 block">
              Client name is required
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
              <span *ngIf="invoiceForm.get('amount')?.hasError('required') && invoiceForm.get('amount')?.touched" 
                    class="text-xs text-red-600 dark:text-red-400 mt-1 block">
                Amount is required
              </span>
            </div>

            <div class="w-1/2">
              <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Due Date</label>
              <input 
                type="date" 
                formControlName="dueDate"
                class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
              <span *ngIf="invoiceForm.get('dueDate')?.hasError('required') && invoiceForm.get('dueDate')?.touched" 
                    class="text-xs text-red-600 dark:text-red-400 mt-1 block">
                Due Date is required
              </span>
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
            <select 
              formControlName="status"
              class="block w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 rounded-xl bg-white dark:bg-white/5 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all">
              <option value="paid">Paid</option>
              <option value="unpaid">Unpaid</option>
              <option value="overdue">Overdue</option>
            </select>
            <span *ngIf="invoiceForm.get('status')?.hasError('required') && invoiceForm.get('status')?.touched" 
                  class="text-xs text-red-600 dark:text-red-400 mt-1 block">
              Status is required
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
          [disabled]="invoiceForm.invalid" 
          (click)="onSubmit()"
          class="!rounded-xl">
          {{isEditMode ? 'Save Changes' : 'Create Invoice'}}
        </button>
      </div>
    </div>
  `
})
export class AddInvoiceDialogComponent {
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<AddInvoiceDialogComponent>);
  
  data = inject<Invoice | null>(MAT_DIALOG_DATA, { optional: true });
  
  isEditMode = !!this.data;

  invoiceForm = this.fb.group({
    client: [this.data?.client || '', Validators.required],
    amount: [this.data?.amount || null, [Validators.required, Validators.min(0.01)]],
    dueDate: [this.data ? this.formatDateForInput(this.data.dueDate) : this.getTodayDateString(), Validators.required],
    status: [this.data?.status || 'unpaid', Validators.required]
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
    if (this.invoiceForm.valid) {
      const formValue = this.invoiceForm.value;
      const invoice: Partial<Invoice> = {
        id: this.data?.id || Math.floor(1000 + Math.random() * 9000).toString(), // Generate 4 digit ID
        client: formValue.client!,
        amount: formValue.amount!,
        dueDate: new Date(formValue.dueDate!).toISOString(),
        date: new Date().toISOString(), // Created date
        status: formValue.status as 'paid' | 'unpaid' | 'overdue'
      };
      this.dialogRef.close(invoice);
    }
  }
}
