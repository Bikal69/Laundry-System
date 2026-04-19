import { OrderList } from "../components/OrderListComponent.tsx";
import { Dashboard } from "../components/Dashboard.tsx";
import { OrderForm } from "../components/OrderFormComponent.tsx";

export const Home = () => {
  return (
    <div className="container">
      <h1>Laundry System</h1>

      <Dashboard />
      <OrderForm refresh={() => window.location.reload()} />
      <OrderList />
    </div>
  );
};