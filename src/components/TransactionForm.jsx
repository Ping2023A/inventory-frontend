import React, { useState } from "react";

const API_URL = "http://localhost:4000/api/inventory/transactions";

export default function TransactionForm({ onSuccess }) {
  const [form, setForm] = useState({
    product_id: "",
    quantity: "",
    type: "SALE",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.product_id || !form.quantity) {
      alert("Fill all fields");
      return;
    }

    const endpoint =
      form.type === "SALE" ? "/sale" : "/restock";

    const payload = {
      transaction_id: "T" + Date.now(),
      product_id: form.product_id.toUpperCase(),
      quantity: parseInt(form.quantity),
      type: form.type,
      timestamp: new Date().toISOString(),
      source: form.type === "SALE" ? "POS" : "WAREHOUSE",
    };

    try {
      await fetch(API_URL + endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      alert("Transaction successful");
      setForm({ product_id: "", quantity: "", type: "SALE" });
      onSuccess();
    } catch (err) {
      console.error(err);
      alert("Error processing transaction");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <h2>Add Transaction</h2>

      <input
        type="text"
        name="product_id"
        placeholder="Product ID (e.g. P1001)"
        value={form.product_id}
        onChange={handleChange}
      />

      <input
        type="number"
        name="quantity"
        placeholder="Quantity"
        value={form.quantity}
        onChange={handleChange}
      />

      <select name="type" value={form.type} onChange={handleChange}>
        <option value="SALE">SALE</option>
        <option value="RESTOCK">RESTOCK</option>
      </select>

      <button type="submit">Submit</button>
    </form>
  );
}