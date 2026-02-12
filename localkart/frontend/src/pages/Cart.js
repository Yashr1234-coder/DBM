import { placeOrder } from '../api';

export default function Cart(){
  const cart = JSON.parse(localStorage.getItem('cart')||'[]');
  const total = cart.reduce((s,i)=>s+i.price*i.qty,0);

  const checkout = async () => {
    // group by shop assumed single shop for simplicity
    const order = { shopId: /* choose shopId */ 1, items: cart.map(c=>({productId:c.productId, qty:c.qty})) };
    try {
      const res = await placeOrder(order);
      alert('Order placed: '+res.data.id);
      localStorage.removeItem('cart');
    } catch(e){ alert('Login required or error'); }
  };

  return (
    <div className="container">
      <h2>Cart</h2>
      {cart.map((c,i)=> <div key={i}>{c.name} x {c.qty} - ₹{c.price*c.qty}</div>)}
      <h3>Total: ₹{total}</h3>
      <button onClick={checkout}>Place Order (simulate payment)</button>
    </div>
  );
}
