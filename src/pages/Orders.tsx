
import Header from '../components/layout/Header';
import OrderFilters from '../components/orders/OrderFilters';
import OrdersTable from '../components/orders/OrdersTable';
import { useOrders } from '../hooks/useOrders';
import './Orders.css';

function Orders() {
  const {
    orders,
    filteredOrders,
    search,
    statusFilter,
    currentPage,
    totalPages,
    handleSearch,
    handleStatusFilter,
    handlePageChange,
  } = useOrders();

  return (
    <div className="page-container">
      <Header title="Orders" />

      <div className="welcome-section">
        <div>
          <h2>All Orders</h2>
          <p>Search, filter and manage your sales orders.</p>
        </div>
      </div>

      <OrderFilters
        search={search}
        statusFilter={statusFilter}
        onSearch={handleSearch}
        onStatusChange={handleStatusFilter}
      />

      <OrdersTable
        orders={orders}
        totalOrders={filteredOrders.length}
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}

export default Orders;
