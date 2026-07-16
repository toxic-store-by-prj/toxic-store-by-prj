import products from "../data/products";
import ProductCard from "./ProductCard";

function ProductGrid() {

  return (

    <section className="product-section">

      <h2 className="section-title">
        PREMIUM COLLECTION
      </h2>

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