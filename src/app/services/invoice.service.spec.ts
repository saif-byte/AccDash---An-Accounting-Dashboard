import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { InvoiceService } from './invoice.service';
import { Invoice } from '../models/invoice.model';

describe('InvoiceService', () => {
  let service: InvoiceService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [InvoiceService]
    });
    service = TestBed.inject(InvoiceService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getInvoices', () => {
    it('should return an Observable of Invoice array', (done) => {
      const mockInvoices: Invoice[] = [
        {
          id: '1',
          client: 'Test Client',
          date: '2024-01-01',
          dueDate: '2024-01-15',
          amount: 1000,
          status: 'paid'
        }
      ];

      service.getInvoices().subscribe(invoices => {
        expect(invoices).toBeDefined();
        expect(Array.isArray(invoices)).toBe(true);
        done();
      });

      const req = httpMock.expectOne('assets/mock-data/invoices.json');
      expect(req.request.method).toBe('GET');
      req.flush(mockInvoices);
    });

    it('should use shareReplay(1) for caching', (done) => {
      const mockInvoices: Invoice[] = [
        { id: '1', client: 'Test', date: '2024-01-01', dueDate: '2024-01-15', amount: 100, status: 'paid' }
      ];
      let result1: Invoice[] | null = null;
      let result2: Invoice[] | null = null;

      // Create observable and subscribe twice, capturing results
      const observable = service.getInvoices();
      
      observable.subscribe(invoices => {
        result1 = invoices;
      });
      
      observable.subscribe(invoices => {
        result2 = invoices;
      });

      // Flush the request
      httpMock.expectOne('assets/mock-data/invoices.json').flush(mockInvoices);
      
      // Verify both subscriptions get the same data (demonstrates shareReplay behavior)
      setTimeout(() => {
        expect(result1).not.toBeNull();
        expect(result2).not.toBeNull();
        expect(result1).toEqual(result2);
        done();
      }, 0);
    });
  });

  describe('createInvoice', () => {
    it('should return the created invoice as Observable', (done) => {
      const newInvoice: Invoice = {
        id: 'new-1',
        client: 'New Client',
        date: '2024-02-01',
        dueDate: '2024-02-15',
        amount: 500,
        status: 'unpaid'
      };

      service.createInvoice(newInvoice).subscribe(invoice => {
        expect(invoice).toEqual(newInvoice);
        done();
      });
    });

    it('should log the invoice creation', () => {
      const consoleSpy = spyOn(console, 'log');
      const invoice: Invoice = {
        id: '2',
        client: 'Test',
        date: '2024-01-01',
        dueDate: '2024-01-15',
        amount: 100,
        status: 'unpaid'
      };

      service.createInvoice(invoice);
      expect(consoleSpy).toHaveBeenCalledWith('Creating invoice:', invoice);
    });
  });

  describe('deleteInvoice', () => {
    it('should return an Observable of void', (done) => {
      service.deleteInvoice('1').subscribe(result => {
        expect(result).toBeUndefined();
        done();
      });
    });

    it('should log the deletion', () => {
      const consoleSpy = spyOn(console, 'log');
      const invoiceId = 'test-id';

      service.deleteInvoice(invoiceId);
      expect(consoleSpy).toHaveBeenCalledWith('Deleting invoice:', invoiceId);
    });
  });
});