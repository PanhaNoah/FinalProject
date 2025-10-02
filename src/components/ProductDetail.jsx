import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const ProductDetail = ({ cart, setCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

  const formatPrice = (price) => parseFloat(price).toLocaleString('en-US');
  const convertToKHR = (usdPrice) =>
    Math.round(parseFloat(usdPrice) * 4100).toLocaleString('en-US');

  useEffect(() => {
    const fetchProduct = async () => {
      const response = await axios.get(
        `https://fakestoreapi.com/products/${id}`
      );
      setProduct(response.data);
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const addToCart = () => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity }]);
    }
  };

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      {/* Cart Button Top Right */}
      <div className="flex justify-end mb-6">
        <Link
          to="/cart"
          className="relative btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition px-4 py-2"
        >
          Cart
          {cart.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              {cart.length}
            </span>
          )}
        </Link>
      </div>

      <h1 className="text-4xl font-bold text-center mb-10">Product Detail</h1>
      <Link to="/" className="btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition mb-6 inline-flex items-center gap-2">
        ← Back to Products
      </Link>

      {/* Product Box (Static Layout) */}
      <div className="flex gap-10 bg-gradient-to-r from-yellow-300 via-pink-200 to-purple-200 p-6 rounded-xl border-2 border-pink-200 shadow-2xl">
        {/* Image */}
        <div className="w-1/2 flex justify-center">
          <img
            src={product.image}
            alt={product.title}
            className="max-h-[400px] object-contain"
          />
        </div>

        {/* Product Details */}
        <div className="w-1/2 space-y-4">
          <h1 className="text-3xl font-bold text-black truncate">{product.title}</h1>
          <p className="text-gray-600 line-clamp-4">{product.description}</p>

          <div className="text-2xl text-green-600 font-bold">
            {convertToKHR(product.price)} ៛
          </div>
          <div className="text-gray-500">${formatPrice(product.price)}</div>

          {/* Quantity Selector */}
          <div className="flex items-center gap-4">
        <button
          onClick={() => setQuantity((q) => Math.max(1, q - 1))}
          className="w-10 h-10 flex items-center justify-center bg-pink-300 text-purple-700 font-bold rounded-full shadow hover:bg-pink-400 transition border-none"
          aria-label="Decrease quantity"
        >
          −
        </button>
        <span className="font-bold text-xl text-purple-700 bg-yellow-100 px-4 py-2 rounded shadow">
          {quantity}
        </span>
        <button
          onClick={() => setQuantity((q) => q + 1)}
          className="w-10 h-10 flex items-center justify-center bg-pink-300 text-purple-700 font-bold rounded-full shadow hover:bg-pink-400 transition border-none"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>

          {/* Add to Cart Button */}
          <button
            onClick={addToCart}
            className="btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition mt-4 flex items-center gap-2"
          >
            Add to Cart = {convertToKHR(product.price * quantity)} ៛
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;