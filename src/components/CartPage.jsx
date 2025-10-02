import React from 'react';
import { Link } from 'react-router-dom';

const CartPage = ({ cart, setCart }) => {
  const formatPrice = (price) => parseFloat(price).toLocaleString('en-US');
  const convertToKHR = (usdPrice) =>
    Math.round(parseFloat(usdPrice) * 4100).toLocaleString('en-US');

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, quantity) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-4 py-10 text-center">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <Link
          to="/"
          className="btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition inline-flex items-center gap-2 px-4 py-2"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <div className="flex justify-end mb-6">
  <Link
    to="/"
    className=" btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition inline-flex items-center gap-2 px-4 py-2"
  >
    Back to Products
   
  </Link>
</div>
      <h1 className="text-4xl font-bold mb-6 text-center">Shopping Cart</h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-6 bg-white p-4 rounded shadow"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-24 h-24 object-contain"
            />
            <div className="flex-1">
              <h2 className="font-semibold text-black">{item.title}</h2>
              <p className="text-gray-500">${formatPrice(item.price)} USD</p>
              <p className="text-green-600 font-bold">
                {convertToKHR(item.price)} ៛
              </p>
            </div>
            <div className="flex items-center gap-2">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="w-8 h-8 flex items-center justify-center bg-pink-300 text-purple-700 font-bold rounded-full shadow hover:bg-pink-400 transition border-none"
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="font-bold text-lg text-purple-700 bg-yellow-100 px-3 py-1 rounded shadow">
              {item.quantity}
            </span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="w-8 h-8 flex items-center justify-center bg-pink-300 text-purple-700 font-bold rounded-full shadow hover:bg-pink-400 transition border-none"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
            <button
              onClick={() => removeFromCart(item.id)}
              className="text-green-600 hover:underline"
            >
              Remove
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 text-right">
        <p className="text-xl font-bold">Total: <span className='text-green-500'>{convertToKHR(total)} ៛</span></p>
        <p className="text-gray-600"><span className='text-white'>(${formatPrice(total)} USD)</span></p>
      </div>
    </div>
  );
};

export default CartPage;