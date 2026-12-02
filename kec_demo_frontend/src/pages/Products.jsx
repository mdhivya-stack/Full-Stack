import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function Products({ user }) {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/product').then((res) => setProducts(res.data.product));
  }, []);

  const handleAddToCart = async (productId) => {
    if (!user) return navigate('/login');
    try {
      await api.post('/cart/add', { productId, quantity: 1 });
      setMessage('Item added to cart!');
      console.log(productId)
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to add to cart');
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Products</h2>
      {message && <div className="alert alert-success">{message}</div>}

      <div className="row g-4">
        {products.map((p) => (
          <div className="col-md-4 col-lg-3" key={p._id}>
            <div className="card h-100 shadow-sm">
              <img
                src={p.image}
                className="card-img-top"
                alt={p.name}
                style={{ height: '180px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <span className="badge bg-secondary align-self-start mb-2">{p.category}</span>
                <h5 className="card-title">{p.name}</h5>
                <p className="card-text text-muted small">{p.description}</p>
                <div className="mt-auto">
                  <p className="fw-bold fs-5 mb-2">₹{p.price}</p>
                  <button
                    className="btn btn-primary w-100"
                    onClick={() => handleAddToCart(p._id)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}