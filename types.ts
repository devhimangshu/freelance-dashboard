
export interface Client {
  id: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string;
  billingCycle: 'Monthly' | 'Quarterly' | 'Yearly';
  createdAt: number;
}

export interface Subscription {
  id: string;
  clientId: string;
  subscriptionType: string;
  amount: number;
  startDate: number;
  endDate: number;
}

export interface Payment {
  id: string;
  clientId: string;
  amount: number;
  paidOn: number;
  subscriptionId?: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  startDate: number;
  renewalDate: number;
}

export interface Reminder {
  id: string;
  type: 'Subscription' | 'Expense';
  title: string;
  daysRemaining: number;
  amount: number;
}
