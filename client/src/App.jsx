import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import ProductBox from "./components/ProductBox";

function App() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const getProducts = async () => {
      const result = await axios.get("http://localhost:4001/products");
      setProducts(result.data.data);
    };

    getProducts();
  }, []);

  const handleDeleteProduct = async (productId) => {
    await axios.delete(`http://localhost:4001/products/${productId}`);
    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== productId)
    );
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>
      <div className="product-list">
        {products.map((product) => (
          <ProductBox
            key={product.id}
            product={product}
            onDelete={handleDeleteProduct}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
