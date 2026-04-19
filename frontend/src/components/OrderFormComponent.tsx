import { useState } from "react";
import { createOrder } from "../api/orderApi";

export const OrderForm = ({ refresh }: any) => {
  const [customerName, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [garments, setGarments] = useState([
    { type: "", quantity: 1, price: 0 },
  ]);

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    await createOrder({ customerName, phone, garments });

    setName("");
    setPhone("");
    setGarments([{ type: "", quantity: 1, price: 0 }]);

    refresh();
  };

  return (
    <div className="card">
      <h2>Create Order</h2>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Customer Name"
          value={customerName}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          placeholder="Phone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        {garments.map((g, i) => (
          <div key={i} className="row">
            <input
              placeholder="Type"
              value={g.type}
              onChange={(e) => {
                    const newG = garments.map((item, index) =>
                        index === i ? { ...item, type: e.target.value } : item
                    );
                    setGarments(newG);
                }}
            />

            <input
              type="number"
              placeholder="Qty"
              value={g.quantity}
              onChange={(e) => {
                const newG = [...garments];
                newG[i].quantity = +e.target.value;
                setGarments(newG);
              }}
            />

            <input
              type="number"
              placeholder="Price"
              value={g.price}
              onChange={(e) => {
                const newG = [...garments];
                newG[i].price = +e.target.value;
                setGarments(newG);
              }}
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() =>
            setGarments([
              ...garments,
              { type: "", quantity: 1, price: 0 },
            ])
          }
        >
          + Add Garment
        </button>

        <button type="submit">Create</button>
      </form>
    </div>
  );
};

