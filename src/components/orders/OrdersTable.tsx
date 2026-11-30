
import type { Order } from '../../types/order';
import OrderRow from './OrderRow';
import './OrdersTable.css';

interface OrdersTableProps {
  orders: Order[];
  totalOrders: number;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function OrdersTable({
  orders,
  totalOrders,
  currentPage,
  totalPages,
  onPageChange,
}: OrdersTableProps) {
  return (
    <div className="orders-table-card">
      <div className="orders-table-header">
        <h3>Recent Orders</h3>
        <span>{totalOrders.toLocaleString()} orders found</span>
      </div>

      <div className="orders-table-scroll">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <OrderRow key={order.id} order={order} />
              ))
            ) : (
              <tr>
                <td colSpan={7} className="empty-orders">
                  No orders found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="orders-pagination">
        <span>
          Page {currentPage} of {Math.max(totalPages, 1)}
        </span>

        <div>
          <button
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
          >
            Previous
          </button>

          <button
            disabled={currentPage >= totalPages || totalPages === 0}
            onClick={() => onPageChange(currentPage + 1)}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrdersTable;
