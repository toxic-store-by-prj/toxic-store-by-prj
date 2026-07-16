import ProductCard from "./ProductCard";
import products from "../data/products";

function ProductGrid() {

  return (

    <section className="product-section">

      <h2>🔥 Trending Products</h2>

      <div className="product-grid">

        {products.map((product) => (

          <ProductCard
            key={product.id}
            product={product}
          />

        ))}

      </div>

    </section>

  );

}

export default ProductGrid;
