import { useParams } from "react-router-dom";

const products = [
  { id: 1, name: "Nike Shoes", price: 2999, image: "https://via.placeholder.com/200" },
  { id: 2, name: "Watch", price: 1999, image: "https://via.placeholder.com/200" }
];

function ProductDetails() {

  const { id } = useParams();

  const product = products.find((p) => p.id === Number(id));

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>
      <img src={product.image} alt="" />
      <p>Price: ₹{product.price}</p>
      <p>This is a great product.</p>
    </div>
  );
}

export default ProductDetails;