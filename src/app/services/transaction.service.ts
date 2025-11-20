import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { Transaction } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private http = inject(HttpClient);
  private dataUrl = 'assets/mock-data/transactions.json';

  getTransactions(): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(this.dataUrl).pipe(shareReplay(1));
  }

  addTransaction(transaction: Transaction): Observable<Transaction> {
    // Mock implementation
    console.log('Adding transaction:', transaction);
    return of(transaction);
  }
}
