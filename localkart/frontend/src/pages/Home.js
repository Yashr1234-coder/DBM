import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getShops } from '../api';

export default function Home(){
  const [shops, setShops] = useState([]);
  useEffect(()=>{ getShops().then(r=>setShops(r.data)).catch(()=>{}); },[]);
  return (
    <div className="container">
      <h2>Nearby Shops</h2>
      <div className="grid">
        {shops.map(s=>(
          <div key={s.id} className="card">
            <h3>{s.name}</h3>
            <p>{s.address}</p>
            <Link to={`/shop/${s.id}`}>View</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
