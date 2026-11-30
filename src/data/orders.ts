
import type { Order, OrderStatus } from '../types/order';

const firstNames = [
  'Ali', 'Ahmed', 'Usman', 'Hamza', 'Bilal',
  'Sara', 'Ayesha', 'Fatima', 'Zara', 'Hina',
];

const lastNames = [
  'Khan', 'Ahmed', 'Malik', 'Sheikh', 'Hussain',
  'Raza', 'Shah', 'Iqbal', 'Butt', 'Chaudhry',
];

const products = [
  { name: 'Laptop', category: 'Electronics', min: 800, max: 2000 },
  { name: 'Smartphone', category: 'Electronics', min: 300, max: 1200 },
  { name: 'Headphones', category: 'Accessories', min: 50, max: 300 },
  { name: 'Keyboard', category: 'Accessories', min: 30, max: 150 },
  { name: 'Office Chair', category: 'Furniture', min: 100, max: 500 },
  { name: 'Monitor', category: 'Electronics', min: 150, max: 700 },
  { name: 'Smart Watch', category: 'Accessories', min: 80, max: 400 },
  { name: 'Tablet', category: 'Electronics', min: 200, max: 900 },
];

const statuses: OrderStatus[] = [
  'Completed',
  'Pending',
  'Cancelled',
];

const paymentMethods = [
  'Credit Card',
  'Debit Card',
  'PayPal',
  'Bank Transfer',
];

const randomItem = <T,>(items: T[]): T =>
  items[Math.floor(Math.random() * items.length)];

const randomAmount = (min: number, max: number): number =>
  Math.floor(Math.random() * (max - min + 1)) + min;

const generateOrderDate = (): string => {
  const start = new Date('2026-01-01').getTime();
  const end = new Date('2026-11-30').getTime();

  return new Date(
    start + Math.random() * (end - start)
  ).toISOString().split('T')[0];
};

export const orders: Order[] = Array.from(
  { length: 5000 },
  (_, index) => {
    const firstName = randomItem(firstNames);
    const lastName = randomItem(lastNames);
    const product = randomItem(products);

    return {
      id: index + 1,
      customerName: `${firstName} ${lastName}`,
      email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}${index + 1}@example.com`,
      product: product.name,
      category: product.category,
      amount: randomAmount(product.min, product.max),
      status: randomItem(statuses),
      orderDate: generateOrderDate(),
      paymentMethod: randomItem(paymentMethods),
    };
  }
);
