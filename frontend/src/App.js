import { useEffect, useState } from "react";
import axios from "axios";

function App() {

  const [items, setItems] = useState([]);
  const [tagFilter, setTagFilter] = useState("");
  const filtered = items.filter(item =>
    tagFilter === "" || item.tags.includes(tagFilter)
  );
  useEffect(() => {
    axios.get("http://localhost:5000/items")
      .then(res => setItems(res.data));
  }, []);

  return (
    <div>

      <h1>Items</h1>
      <input
        placeholder="Search"
        onChange={(e) => setTagFilter(e.target.value)}
      />
      {filtered.map(item => (
        <div className="card" key={item.id}>

          <img src={item.image} width="200" />

          <h3>{item.name}</h3>

          <p>{item.description}</p>

          <p>Price: ₹{item.price}</p>

          <p>Quantity: {item.quantity}</p>

          <p className="tags">Tags: {item.tags.join(", ")}</p>

        </div>
      ))}

    </div>
  );
}

export default App;