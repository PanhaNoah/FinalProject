
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const ProductContainer = ({ cart, setCart }) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const formatPrice = (price) => parseFloat(price).toLocaleString('en-US');
  const convertToKHR = (usdPrice) =>
    Math.round(parseFloat(usdPrice) * 4100).toLocaleString('en-US');

  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);
    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      const response = await axios.get('https://fakestoreapi.com/products');
      setData(response.data);
      setLoading(false);
    };
    fetchData();
  }, []);

  return (
    
    <div className="container mx-auto mt-10 px-4">
      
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
      <h1 className="font-bold text-4xl mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-transparent  text-center bg-clip-text drop-shadow-lg">Products</h1>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="flex flex-wrap gap-6 justify-center">
          {data.map((item) => (
            <div
              key={item.id}
              className="w-[280px] h-[450px] bg-white border rounded-lg shadow p-4 flex flex-col"
            >
              <Link to={`/product/${item.id}`}>
                <div className="h-[220px] flex items-center justify-center">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="max-h-full object-contain"
                  />
                </div>
              </Link>

              <h2 className="text-lg font-semibold mt-4 text-black line-clamp-1">
                {item.title}
              </h2>
              <h2 className="text-sm mt-4 text-black line-clamp-4">
                {item.description}
              </h2>

              <div className="mt-auto flex items-center justify-between">
                <div>
                  <div className="text-xl font-bold text-green-600">
                    {convertToKHR(item.price)} ៛
                  </div>
                  <div className="text-sm text-gray-500">
                    ${formatPrice(item.price)}
                  </div>
                </div>
                <button
                  onClick={() => addToCart(item)}
                  className="btn bg-yellow-300 text-purple-700 font-bold rounded-[10px] border-none shadow hover:bg-yellow-400 transition flex items-center gap-2 px-4 py-2"
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductContainer;
