
import type { Order } from '../types/order';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(value);
}

export function calculateRevenue(orders: Order[]): number {
  return orders
    .filter((order) => order.status === 'Completed')
    .reduce((total, order) => total + order.amount, 0);
}

export function calculateAverageOrderValue(
  orders: Order[]
): number {
  const completedOrders = orders.filter(
    (order) => order.status === 'Completed'
  );

  if (completedOrders.length === 0) return 0;

  return (
    calculateRevenue(orders) / completedOrders.length
  );
}
