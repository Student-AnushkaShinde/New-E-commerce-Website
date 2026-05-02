import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./../styles/home.css";
import nike from "../assets/nike shoes.jpg";
import watch from "../assets/smartwatch.jpg";
import headphones from "../assets/headphone.jpg";
import shoes from "../assets/sport shoes.jpg";


const products = [
  {
    id: 1,
    name: "Nike Air Shoes",
    price: 2999,
    image: nike
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 1999,
    image: watch
  },
  {
    id: 3,
    name: "Headphones",
    price: 1499,
    image: headphones
  },
  {
    id: 4,
    name: "Sports Shoes",
    price: 3499,
    image: shoes
  }
];

function Home() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [price, setPrice] = useState(5000);

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  let filtered = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) &&
      p.price <= price
    );

  if (sort === "low") filtered.sort((a, b) => a.price - b.price);
  if (sort === "high") filtered.sort((a, b) => b.price - a.price);

  return (
    <div className="container">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>Filters</h2>

        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearch(e.target.value)}
        />

        <select onChange={(e) => setSort(e.target.value)}>
          <option value="">Sort</option>
          <option value="low">Price Low → High</option>
          <option value="high">Price High → Low</option>
        </select>

        <div className="price-filter">
          <p>Max Price: ₹{price}</p>
          <input
            type="range"
            min="0"
            max="5000"
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>
      </div>

      {/* PRODUCTS */}
      <div className="products">
        {filtered.length === 0 ? (
          <h2>No Products Found</h2>
        ) : (
          filtered.map((item) => (
            <div className="card" key={item.id}>
              <img
                src={item.image}
                alt={item.name}
                onClick={() => navigate(`/product/${item.id}`)}
              />

              <h3>{item.name}</h3>
              <p className="price">₹{item.price}</p>

              <button onClick={() => addToCart(item)}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Home;