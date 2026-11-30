
import type { OrderStatus } from '../../types/order';
import './OrderFilters.css';

interface OrderFiltersProps {
  search: string;
  statusFilter: OrderStatus | 'All';
  onSearch: (value: string) => void;
  onStatusChange: (value: OrderStatus | 'All') => void;
}

function OrderFilters({
  search,
  statusFilter,
  onSearch,
  onStatusChange,
}: OrderFiltersProps) {
  return (
    <div className="orders-toolbar">
      <input
        type="text"
        className="order-search"
        placeholder="Search customer or product..."
        value={search}
        onChange={(event) => onSearch(event.target.value)}
      />

      <select
        className="order-status-filter"
        value={statusFilter}
        onChange={(event) =>
          onStatusChange(event.target.value as OrderStatus | 'All')
        }
      >
        <option value="All">All Orders</option>
        <option value="Completed">Completed</option>
        <option value="Pending">Pending</option>
        <option value="Cancelled">Cancelled</option>
      </select>
    </div>
  );
}

export default OrderFilters;
