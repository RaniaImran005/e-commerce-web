import "./Product.css";

function Products({ setCart }) {
  const products = [
    {
      id: 1,
      name: "Phone",
      price: 100000,
      image: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/hermano/verge/product/image/10173/236791_Apple_iPhone_15_and_15_Plus_review_DSeifert_0017.jpg?quality=90&strip=all&crop=16.666666666667%2C0%2C66.666666666667%2C100&w=2400",
    },
    {
      id: 2,
      name: "Laptop",
      price: 70000,
      image: "https://laptopsking.com/cdn/shop/products/20220418_135326.jpg?v=1650284237&width=1946",
    },
  ];

  return (
    <div className="container">
      <h2>Products</h2>

      <div className="products">
        {products.map((p) => (
          <div className="card" key={p.id}>
            <img src={p.image} alt={p.name} className="product-img" />

            <h3>{p.name}</h3>
            <p>${p.price}</p>

            <button onClick={() => setCart((prev) => [...prev, p])}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
