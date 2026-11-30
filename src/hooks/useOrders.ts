
import { useMemo, useState, useCallback } from 'react';
import { orders } from '../data/orders';
import type { OrderStatus } from '../types/order';

export function useOrders() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<
    OrderStatus | 'All'
  >('All');

  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 10;

  // Search and filter orders efficiently
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesSearch =
        order.customerName.toLowerCase().includes(search.toLowerCase()) ||
        order.email.toLowerCase().includes(search.toLowerCase()) ||
        order.product.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === 'All' || order.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [search, statusFilter]);

  // Pagination calculation
  const paginatedOrders = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;

    return filteredOrders.slice(
      startIndex,
      startIndex + itemsPerPage
    );
  }, [filteredOrders, currentPage]);

  // Total pages
  const totalPages = Math.ceil(
    filteredOrders.length / itemsPerPage
  );

  // Stable search handler
  const handleSearch = useCallback((value: string) => {
    setSearch(value);
    setCurrentPage(1);
  }, []);

  // Stable filter handler
  const handleStatusFilter = useCallback(
    (value: OrderStatus | 'All') => {
      setStatusFilter(value);
      setCurrentPage(1);
    },
    []
  );

  // Stable pagination handler
  const handlePageChange = useCallback((page: number) => {
    setCurrentPage(page);
  }, []);

  return {
    orders: paginatedOrders,
    filteredOrders,
    search,
    statusFilter,
    currentPage,
    totalPages,
    handleSearch,
    handleStatusFilter,
    handlePageChange,
  };
}
