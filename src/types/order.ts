
export type OrderStatus = 'Completed' | 'Pending' | 'Cancelled';

export interface Order {
  id: number;
  customerName: string;
  email: string;
  product: string;
  category: string;
  amount: number;
  status: OrderStatus;
  orderDate: string;
  paymentMethod: string;
}

export interface AnalyticsStats {
  totalRevenue: number;
  totalOrders: number;
  totalCustomers: number;
  averageOrderValue: number;
}
