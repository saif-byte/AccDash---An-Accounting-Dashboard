import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { TransactionService } from './transaction.service';
import { Transaction } from '../models/transaction.model';

describe('TransactionService', () => {
  let service: TransactionService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [TransactionService]
    });
    service = TestBed.inject(TransactionService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getTransactions', () => {
    it('should return an Observable of Transaction array', (done) => {
      const mockTransactions: Transaction[] = [
        {
          id: '1',
          date: '2024-01-01',
          description: 'Test Transaction',
          amount: 100,
          type: 'income',
          category: 'Sales',
          status: 'completed'
        }
      ];

      service.getTransactions().subscribe(transactions => {
        expect(transactions).toBeDefined();
        expect(Array.isArray(transactions)).toBe(true);
        done();
      });

      const req = httpMock.expectOne('assets/mock-data/transactions.json');
      expect(req.request.method).toBe('GET');
      req.flush(mockTransactions);
    });

    it('should fetch from the correct data URL', (done) => {
      service.getTransactions().subscribe();

      const req = httpMock.expectOne('assets/mock-data/transactions.json');
      expect(req.request.urlWithParams).toBe('assets/mock-data/transactions.json');
      req.flush([]);
      done();
    });

    it('should use shareReplay(1) for caching', (done) => {
      const mockTransactions: Transaction[] = [
        { id: '1', date: '2024-01-01', description: 'Test', amount: 100, type: 'income', category: 'Test', status: 'completed' }
      ];
      let result1: Transaction[] | null = null;
      let result2: Transaction[] | null = null;

      // Create observable and subscribe twice, capturing results
      const observable = service.getTransactions();
      
      observable.subscribe(transactions => {
        result1 = transactions;
      });
      
      observable.subscribe(transactions => {
        result2 = transactions;
      });

      // Flush the request
      httpMock.expectOne('assets/mock-data/transactions.json').flush(mockTransactions);
      
      // Verify both subscriptions get the same data (demonstrates shareReplay behavior)
      setTimeout(() => {
        expect(result1).not.toBeNull();
        expect(result2).not.toBeNull();
        expect(result1).toEqual(result2);
        done();
      }, 0);
    });
  });

  describe('addTransaction', () => {
    it('should return the added transaction as Observable', (done) => {
      const newTransaction: Transaction = {
        id: 'new-1',
        date: '2024-02-01',
        description: 'New Transaction',
        amount: 500,
        type: 'expense',
        category: 'Utilities',
        status: 'pending'
      };

      service.addTransaction(newTransaction).subscribe(transaction => {
        expect(transaction).toEqual(newTransaction);
        done();
      });
    });

    it('should log the transaction addition', () => {
      const consoleSpy = spyOn(console, 'log');
      const transaction: Transaction = {
        id: '2',
        date: '2024-01-01',
        description: 'Test',
        amount: 100,
        type: 'income',
        category: 'Sales',
        status: 'completed'
      };

      service.addTransaction(transaction);
      expect(consoleSpy).toHaveBeenCalledWith('Adding transaction:', transaction);
    });

    it('should handle transactions with different types', (done) => {
      const incomeTransaction: Transaction = {
        id: 'income-1',
        date: '2024-01-01',
        description: 'Salary',
        amount: 5000,
        type: 'income',
        category: 'Salary',
        status: 'completed'
      };

      const expenseTransaction: Transaction = {
        id: 'expense-1',
        date: '2024-01-02',
        description: 'Rent',
        amount: 1500,
        type: 'expense',
        category: 'Rent',
        status: 'completed'
      };

      service.addTransaction(incomeTransaction).subscribe(t => {
        expect(t.type).toBe('income');
      });

      service.addTransaction(expenseTransaction).subscribe(t => {
        expect(t.type).toBe('expense');
        done();
      });
    });
  });
});