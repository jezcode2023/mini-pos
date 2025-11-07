import { useState } from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import ReceiptModal from "./components/ReceiptModal";
import AddProduct from "./components/AddProduct";
import { products } from "./data/products";

function App() {
  const [dark, setDark] = useState(false);
  const [cart, setCart] = useState([]);
  const [showReceipt, setShowReceipt] = useState(false);
  const [inventory, setInventory] = useState(products);

  const addProductToInventory = (newProduct) => {
    setInventory((prev) => [...prev, newProduct]);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, qty } : item))
    );
  };

  const removeItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className={dark ? "dark" : ""}>
      <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white p-6">
        <button
          onClick={() => setDark(!dark)}
          className="mb-4 px-4 py-2 rounded bg-gray-200 dark:bg-gray-700"
        >
          Toggle {dark ? "Light" : "Dark"} Mode
        </button>
        <div className="container">
          <h1 className="text-center mb-20 font-bold text-4xl"
          >Mini POS System</h1>
          <AddProduct onAdd={addProductToInventory} />
          <ProductList products={inventory} addToCart={addToCart} />
          <Cart cart={cart} updateQty={updateQty} removeItem={removeItem} />
          <Checkout cart={cart} onCheckout={() => setShowReceipt(true)} />
          {showReceipt && (
            <ReceiptModal
              cart={cart}
              total={cart.reduce((sum, item) => sum + item.price * item.qty, 0)}
              onClose={() => setShowReceipt(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;