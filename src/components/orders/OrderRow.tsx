
import type { Order } from '../../types/order';
import { formatCurrency } from '../../utils/calculations';

interface OrderRowProps {
  order: Order;
}

function OrderRow({ order }: OrderRowProps) {
  return (
    <tr>
      <td>#{order.id}</td>

      <td>
        <strong>{order.customerName}</strong>
        <br />
        {order.email}
      </td>

      <td>{order.product}</td>

      <td>{order.category}</td>

      <td>{formatCurrency(order.amount)}</td>

      <td>
        <span className={`order-status ${order.status.toLowerCase()}`}>
          {order.status}
        </span>
      </td>

      <td>{order.orderDate}</td>
    </tr>
  );
}

export default OrderRow;
