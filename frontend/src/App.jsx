
import React, { useEffect, useState } from "react";

export default function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((r) => r.json())
      .then(setProducts);
  }, []);

  return (
    <div>
      <h1>Naksh Products</h1>
      {products.map((p) => (
        <div key={p.id}>
          <h3>{p.name}</h3>
          <p>₹ {p.price}</p>
          <button>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
