
import { CategoryGroup } from './types';

export const INITIAL_BUDGET: CategoryGroup[] = [
  {
    name: 'Housing & Utilities',
    subtotal: 4760,
    items: [
      { id: 1, category: 'Housing & Utilities', name: 'Mortgage', planned: 3250, spent: 0 },
      { id: 2, category: 'Housing & Utilities', name: 'HOA Fee', planned: 850, spent: 0 },
      { id: 3, category: 'Housing & Utilities', name: 'Electricity', planned: 400, spent: 0 },
      { id: 4, category: 'Housing & Utilities', name: 'Phone Bill', planned: 180, spent: 0 },
      { id: 5, category: 'Housing & Utilities', name: 'Internet', planned: 80, spent: 0 },
    ],
  },
  {
    name: 'Transportation',
    subtotal: 1250,
    items: [
      { id: 6, category: 'Transportation', name: 'Car Payment 2', planned: 433, spent: 0 },
      { id: 7, category: 'Transportation', name: 'Car Loan 1', planned: 426, spent: 0 },
      { id: 8, category: 'Transportation', name: 'Gas', planned: 200, spent: 0 },
      { id: 9, category: 'Transportation', name: 'Car Insurance', planned: 166, spent: 0 },
      { id: 10, category: 'Transportation', name: 'Oil Change Sinking Fund', planned: 25, spent: 0 },
    ],
  },
  {
    name: 'Debt Payments',
    subtotal: 497,
    items: [
      { id: 11, category: 'Debt Payments', name: 'Personal Loan', planned: 322, spent: 0 },
      { id: 12, category: 'Debt Payments', name: 'Student Loans', planned: 145, spent: 0 },
      { id: 13, category: 'Debt Payments', name: 'Discover Card', planned: 30, spent: 0 },
    ],
  },
  {
    name: 'Lifestyle & Subs',
    subtotal: 149,
    items: [
      { id: 14, category: 'Lifestyle & Subs', name: 'Household Supplies', planned: 50, spent: 0 },
      { id: 15, category: 'Lifestyle & Subs', name: 'Gym', planned: 34, spent: 0 },
      { id: 16, category: 'Lifestyle & Subs', name: 'Apple Music', planned: 28, spent: 0 },
      { id: 17, category: 'Lifestyle & Subs', name: 'Kindle Unlimited', planned: 16, spent: 0 },
      { id: 18, category: 'Lifestyle & Subs', name: 'Minecraft Realms', planned: 9, spent: 0 },
      { id: 19, category: 'Lifestyle & Subs', name: 'Oura Ring (Ent.)', planned: 6, spent: 0 },
      { id: 20, category: 'Lifestyle & Subs', name: 'Apple Storage (Ent.)', planned: 6, spent: 0 },
    ],
  },
  {
    name: 'Savings & Giving',
    subtotal: 1300,
    items: [
      { id: 21, category: 'Savings & Giving', name: 'Tithe', planned: 800, spent: 0 },
      { id: 22, category: 'Savings & Giving', name: 'Sinking Vacation Fund', planned: 500, spent: 0 },
    ],
  },
  {
    name: 'Other',
    subtotal: 0,
    items: [
      { id: 23, category: 'Other', name: 'Groceries (Cash Tips)', planned: 0, spent: 0 },
    ],
  },
];
