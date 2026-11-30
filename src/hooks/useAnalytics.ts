
import { useMemo } from 'react';
import { orders } from '../data/orders';
import type { AnalyticsStats } from '../types/order';

export function useAnalytics() {
  const stats: AnalyticsStats = useMemo(() => {
    const completedOrders = orders.filter(
      (order) => order.status === 'Completed'
    );

    const totalRevenue = completedOrders.reduce(
      (total, order) => total + order.amount,
      0
    );

    const totalCustomers = new Set(
      orders.map((order) => order.email)
    ).size;

    return {
      totalRevenue,
      totalOrders: orders.length,
      totalCustomers,
      averageOrderValue:
        completedOrders.length > 0
          ? totalRevenue / completedOrders.length
          : 0,
    };
  }, []);

  const monthlyRevenue = useMemo(() => {
    const revenue: Record<string, number> = {};

    orders.forEach((order) => {
      if (order.status !== 'Completed') return;

      const month = order.orderDate.slice(0, 7);

      revenue[month] =
        (revenue[month] || 0) + order.amount;
    });

    return Object.entries(revenue)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, amount]) => ({
        month,
        revenue: amount,
      }));
  }, []);

  const statusDistribution = useMemo(() => {
    return [
      {
        status: 'Completed',
        count: orders.filter(
          (order) => order.status === 'Completed'
        ).length,
      },
      {
        status: 'Pending',
        count: orders.filter(
          (order) => order.status === 'Pending'
        ).length,
      },
      {
        status: 'Cancelled',
        count: orders.filter(
          (order) => order.status === 'Cancelled'
        ).length,
      },
    ];
  }, []);

  return {
    stats,
    monthlyRevenue,
    statusDistribution,
  };
}
