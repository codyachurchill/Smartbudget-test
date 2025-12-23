
import { AppCommand } from './types';

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
};

export const parseCommand = (input: string): AppCommand | null => {
  const trimmed = input.trim().toLowerCase();
  
  if (trimmed === 'reset') {
    return { type: 'reset' };
  }

  const parts = input.trim().split(/\s+/);
  if (parts.length < 2) return null;

  const amount = parseFloat(parts[0].replace(/[^0-9.]/g, ''));
  const line = parseInt(parts[1], 10);

  if (isNaN(amount) || isNaN(line)) return null;
  return { type: 'transaction', amount, line };
};
