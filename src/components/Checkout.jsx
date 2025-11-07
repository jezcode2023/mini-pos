function Checkout({ cart, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  return (
    <div className="my-6">
      <h2 className="text-xl font-semibold mb-4">Checkout</h2>
      <p className="text-lg font-bold">Total: ${total.toFixed(2)}</p>
      <button
        disabled={cart.length === 0}
        onClick={onCheckout}
        className={`mt-2 px-4 py-2 rounded text-white ${
          cart.length === 0 ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"
        }`}
      >
        Process Payment
      </button>
    </div>
  );
}

export default Checkout;