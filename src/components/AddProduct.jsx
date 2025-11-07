import { useState } from "react";

function AddProduct({ onAdd }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !price || !stock) return;

    onAdd({
      id: Date.now(),
      name,
      price: parseFloat(price),
      stock: parseInt(stock),
    });

    setName("");
    setPrice("");
    setStock("");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-gray-100 dark:bg-gray-800 p-4 rounded mb-6">
      <h2 className="text-lg font-semibold mb-2">Add Product</h2>
      <div className="flex flex-col gap-2">
        <input
          type="text"
          placeholder="Product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="p-2 border rounded"
        />
        <input
          type="number"
          placeholder="Stock quantity"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="p-2 border rounded"
        />
        <button type="submit" className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600">
          Add to Inventory
        </button>
      </div>
    </form>
  );
}

export default AddProduct;