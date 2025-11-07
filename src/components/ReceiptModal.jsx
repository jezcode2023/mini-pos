function ReceiptModal({ cart, total, onClose }) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 p-6 rounded shadow-lg w-96">
        <h2 className="text-xl font-bold mb-4">Receipt</h2>
        <ul className="mb-4">
          {cart.map((item) => (
            <li key={item.id} className="flex justify-between">
              <span>{item.name} × {item.qty}</span>
              <span>${item.price * item.qty}</span>
            </li>
          ))}
        </ul>
        <p className="font-semibold text-right">Total: ${total.toFixed(2)}</p>
        <button
          onClick={onClose}
          className="mt-4 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          Close
        </button>
      </div>
    </div>
  );
}

export default ReceiptModal;