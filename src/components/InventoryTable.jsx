import { useState } from "react";

const InventoryTable = ({ inventory = [], setInventory, allInventory }) => {
  const [editId, setEditId] = useState(null);
  const [newStock, setNewStock] = useState("");

  const getStatus = (stock) => {
    if (stock === 0) return "Out of Stock";
    if (stock < 20) return "Low Stock";
    return "In Stock";
  };

  const getStatusClass = (stock) => {
    if (stock === 0) return "tag red";
    if (stock < 20) return "tag orange";
    return "tag green";
  };

  const handleEdit = (item) => {
    setEditId(item.id);
    setNewStock(item.stock);
  };

  const handleSave = (id) => {
    const updated = allInventory.map((item) =>
      item.id === id ? { ...item, stock: Number(newStock) } : item
    );

    setInventory(updated);
    setEditId(null);
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>Code</th> {/* CHANGED */}
          <th>Location</th>
          <th>Stock</th>
          <th>Status</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {inventory.map((item) => (
          <tr key={item.id}>
            <td>{item.product}</td>
            <td>{item.code}</td> {/* CHANGED */}
            <td>{item.location}</td>

            <td>
              {editId === item.id ? (
                <input
                  type="number"
                  value={newStock}
                  onChange={(e) => setNewStock(e.target.value)}
                  className="stock-input"
                />
              ) : (
                item.stock
              )}
            </td>

            <td>
              <span className={getStatusClass(item.stock)}>
                {getStatus(item.stock)}
              </span>
            </td>

            <td>
              {editId === item.id ? (
                <button className="save-btn" onClick={() => handleSave(item.id)}>
                  Save
                </button>
              ) : (
                <button className="edit-btn" onClick={() => handleEdit(item)}>
                  Edit
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default InventoryTable;