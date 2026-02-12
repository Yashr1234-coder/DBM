import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts } from '../api';

export default function Shop(){
  const { id } = useParams();
  const [products, setProducts] = useState([]);
  useEffect(()=>{ getProducts(id).then(r=>setProducts(r.data)).catch(()=>{}); },[id]);

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem('cart')||'[]');
    cart.push({productId: product.id, name: product.name, price: product.price, qty:1});
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Added to cart');
  };

  return (
    <div className="container">
      <h2>Products</h2>
      <div className="grid">
        {products.map(p=>(
          <div className="card" key={p.id}>
            <h4>{p.name}</h4>
            <p>₹{p.price}</p>
            <button onClick={()=>addToCart(p)}>Add</button>
          </div>
        ))}
      </div>
    </div>
  );
}
