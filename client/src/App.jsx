import "./App.css";
import { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [products, setProducts] = useState([]);
  
  async function getProducts() {
    try {
    const product = await axios.get("http://localhost:4001/products");
    setProducts(product.data.data);
    } catch (error) {
      console.error(error);
    }
  }

  async function deleteProducts(id) {
    try {
      await axios.delete(`http://localhost:4001/products/${id}`);
      getProducts()
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>

      <div className="product-list">
        {products.map((product) => {
          return (
            <div className="product" key={product.id}>
              <div className="product-preview">
                <img
                  src={product.image}
                  alt={product.name}
                  width="350"
                  height="350"
                />
              </div>

              <div className="product-detail">
                <h1>Product name: {product.name}</h1>
                <h2>Product price: {product.price} Baht</h2>
                <p>Product description: {product.description}</p>
              </div>

              <button className="delete-button" onClick={() => deleteProducts(product.id)}>x</button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;
