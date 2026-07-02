function ProductBox({ product, onDelete }) {
  return (
    <div className="product">
      <div className="product-preview">
        <img
          src={product.image}
          alt="some product"
          width="350"
          height="350"
        />
      </div>
      <div className="product-detail">
        <h1>Product name: {product.name}</h1>
        <h2>Product price: {product.price}</h2>
        <p>Product description: {product.description}</p>
      </div>

      <button
        className="delete-button"
        onClick={() => onDelete(product.id)}
      >
        x
      </button>
    </div>
  );
}

export default ProductBox;
