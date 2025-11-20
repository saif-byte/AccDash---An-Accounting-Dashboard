import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { shareReplay } from 'rxjs/operators';
import { Invoice } from '../models/invoice.model';

@Injectable({
  providedIn: 'root'
})
export class InvoiceService {
  private http = inject(HttpClient);
  private dataUrl = 'assets/mock-data/invoices.json';

  getInvoices(): Observable<Invoice[]> {
    return this.http.get<Invoice[]>(this.dataUrl).pipe(shareReplay(1));
  }

  createInvoice(invoice: Invoice): Observable<Invoice> {
    console.log('Creating invoice:', invoice);
    return of(invoice);
  }

  deleteInvoice(id: string): Observable<void> {
    console.log('Deleting invoice:', id);
    return of(void 0);
  }
}
