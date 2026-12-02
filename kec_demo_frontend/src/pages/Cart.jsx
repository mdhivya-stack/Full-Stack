import { useEffect, useState } from 'react';
import api from '../api';

export default function Cart() {
  const [cart, setCart] = useState({ items: [] });

  useEffect(() => {
    api.get('/cart').then((res) => setCart(res.data));
   
  }, []);

  const handleIncrease = async (id) => {
    const { data } = await api.put(`/cart/increase/${id}`);
    setCart(data);
  };

  const handleDecrease = async (id) => {
    const { data } = await api.put(`/cart/decrease/${id}`);
    setCart(data);
  };

  const handleRemove = async (id) => {
    const { data } = await api.delete(`/cart/remove/${id}`);
    setCart(data);
  };

  const validItems = cart.items?.filter((i) => i.product) || [];
  const totalPrice = validItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Your Cart</h2>

      {validItems.length === 0 ? (
        <div className="alert alert-info">Your cart is empty.</div>
      ) : (
        <>
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {validItems.map((item) => (
                <tr key={item.product._id}>
                  <td>{item.product.name}</td>
                  <td>₹{item.product.price}</td>
                  <td>
                    <div className="d-flex align-items-center gap-2">
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleDecrease(item.product._id)}
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        className="btn btn-outline-secondary btn-sm"
                        onClick={() => handleIncrease(item.product._id)}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td>₹{item.product.price * item.quantity}</td>
                  <td>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => handleRemove(item.product._id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="text-end mt-3">
            <h4>Total: ₹{totalPrice}</h4>
          </div>
        </>
      )}
    </div>
  );
}