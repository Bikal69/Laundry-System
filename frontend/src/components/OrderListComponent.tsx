import { useEffect, useState } from "react";
import { getOrders, updateStatus } from "../api/orderApi";

export const OrderList = () => {
  const [orders, setOrders] = useState<any[]>([]);

  // 🔹 filter state
  const [filters, setFilters] = useState({
    status: "",
    customerName: "",
    phone: "",
  });

  const fetchOrders = async () => {
    const res = await getOrders(filters);
    setOrders(res.data);
  };

  useEffect(() => {
    fetchOrders();
  }, [filters]);

  return (
    <div className="card">
      <h2>Orders</h2>

      {/* 🔍 FILTER SECTION */}
      <div className="filters">
        <input
          placeholder="Customer Name"
          value={filters.customerName}
          onChange={(e) =>
            setFilters({ ...filters, customerName: e.target.value })
          }
        />

        <input
          placeholder="Phone"
          value={filters.phone}
          onChange={(e) =>
            setFilters({ ...filters, phone: e.target.value })
          }
        />

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
        >
          <option value="">All Status</option>
          <option value="RECEIVED">RECEIVED</option>
          <option value="PROCESSING">PROCESSING</option>
          <option value="READY">READY</option>
          <option value="DELIVERED">DELIVERED</option>
        </select>

        <button onClick={fetchOrders}>Apply Filters</button>
      </div>

      {/* 📋 ORDER LIST */}
      {orders.map((o) => (
        <div key={o.id} className="order">
          <h4>{o.customerName}</h4>
          <p>{o.phone}</p>
          <p>Status: {o.status}</p>

          <select
            value={o.status}
            onChange={(e) =>
              updateStatus(o.id, e.target.value).then(fetchOrders)
            }
          >
            <option value="RECEIVED">RECEIVED</option>
            <option value="PROCESSING">PROCESSING</option>
            <option value="READY">READY</option>
            <option value="DELIVERED">DELIVERED</option>
          </select>
        </div>
      ))}
    </div>
  );
};