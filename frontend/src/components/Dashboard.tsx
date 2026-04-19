import { useEffect, useState } from "react";
import { getDashboard } from "../api/orderApi";

export const Dashboard = () => {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    getDashboard().then((res) => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="card">
      <h2>Dashboard</h2>
      <p>Total Orders: {data.totalOrders}</p>
      <p>Total Revenue: ₹{data.totalRevenue}</p>

      <h4>Status Breakdown</h4>
      {Object.entries(data.statusCounts).map(([k, v]) => (
        <p key={k}>
          {k}: {v as number}
        </p>
      ))}
    </div>
  );
};