import { Transaction } from './transaction.model';

describe('Transaction Model', () => {
  it('should create a valid transaction object', () => {
    const transaction: Transaction = {
      id: '1',
      date: '2024-01-15',
      description: 'Test transaction',
      amount: 100.50,
      type: 'income',
      category: 'Sales',
      status: 'completed'
    };

    expect(transaction.id).toBe('1');
    expect(transaction.date).toBe('2024-01-15');
    expect(transaction.description).toBe('Test transaction');
    expect(transaction.amount).toBe(100.50);
    expect(transaction.type).toBe('income');
    expect(transaction.category).toBe('Sales');
    expect(transaction.status).toBe('completed');
  });

  it('should allow expense type transactions', () => {
    const transaction: Transaction = {
      id: '2',
      date: '2024-01-16',
      description: 'Office supplies',
      amount: 50.00,
      type: 'expense',
      category: 'Office',
      status: 'pending'
    };

    expect(transaction.type).toBe('expense');
    expect(transaction.status).toBe('pending');
  });

  it('should allow all valid status values', () => {
    const statuses: Transaction['status'][] = ['completed', 'pending', 'failed'];

    statuses.forEach(status => {
      const transaction: Transaction = {
        id: `test-${status}`,
        date: '2024-01-01',
        description: 'Test',
        amount: 10,
        type: 'income',
        category: 'Test',
        status: status
      };
      expect(transaction.status).toBe(status);
    });
  });

  it('should allow all valid type values', () => {
    const types: Transaction['type'][] = ['income', 'expense'];

    types.forEach(type => {
      const transaction: Transaction = {
        id: `test-${type}`,
        date: '2024-01-01',
        description: 'Test',
        amount: 10,
        type: type,
        category: 'Test',
        status: 'completed'
      };
      expect(transaction.type).toBe(type);
    });
  });
});