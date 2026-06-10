import { Invoice, InvoiceItem } from './invoice.model';

describe('Invoice Model', () => {
  it('should create a valid invoice object', () => {
    const invoice: Invoice = {
      id: '1',
      client: 'Test Client',
      date: '2024-01-15',
      dueDate: '2024-02-15',
      amount: 1000.00,
      status: 'paid'
    };

    expect(invoice.id).toBe('1');
    expect(invoice.client).toBe('Test Client');
    expect(invoice.date).toBe('2024-01-15');
    expect(invoice.dueDate).toBe('2024-02-15');
    expect(invoice.amount).toBe(1000.00);
    expect(invoice.status).toBe('paid');
  });

  it('should allow all valid status values', () => {
    const statuses: Invoice['status'][] = ['paid', 'unpaid', 'overdue'];

    statuses.forEach(status => {
      const invoice: Invoice = {
        id: `test-${status}`,
        client: 'Test',
        date: '2024-01-01',
        dueDate: '2024-01-15',
        amount: 100,
        status: status
      };
      expect(invoice.status).toBe(status);
    });
  });

  it('should support optional items array', () => {
    const items: InvoiceItem[] = [
      { description: 'Service A', quantity: 2, unitPrice: 100, total: 200 },
      { description: 'Service B', quantity: 1, unitPrice: 50, total: 50 }
    ];

    const invoice: Invoice = {
      id: '1',
      client: 'Client with items',
      date: '2024-01-01',
      dueDate: '2024-01-15',
      amount: 250,
      status: 'unpaid',
      items: items
    };

    expect(invoice.items).toBeDefined();
    expect(invoice.items!.length).toBe(2);
    expect(invoice.items![0].description).toBe('Service A');
    expect(invoice.items![1].total).toBe(50);
  });

  it('should work without items array', () => {
    const invoice: Invoice = {
      id: '2',
      client: 'Simple client',
      date: '2024-01-01',
      dueDate: '2024-01-15',
      amount: 100,
      status: 'paid'
    };

    expect(invoice.items).toBeUndefined();
  });
});

describe('InvoiceItem Model', () => {
  it('should create a valid invoice item', () => {
    const item: InvoiceItem = {
      description: 'Web Development',
      quantity: 40,
      unitPrice: 150,
      total: 6000
    };

    expect(item.description).toBe('Web Development');
    expect(item.quantity).toBe(40);
    expect(item.unitPrice).toBe(150);
    expect(item.total).toBe(6000);
  });

  it('should calculate total correctly', () => {
    const quantity = 3;
    const unitPrice = 99.99;
    const total = quantity * unitPrice;

    const item: InvoiceItem = {
      description: 'Product',
      quantity: quantity,
      unitPrice: unitPrice,
      total: total
    };

    expect(item.total).toBeCloseTo(299.97, 5);
  });
});