import { Link, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";

import { getProducts } from "../services/productService";

import "../styles/category.css";


function Category() {


  const { category } = useParams();


  const { addWishlist } =
    useContext(WishlistContext);


  const { addCart } =
    useContext(CartContext);



  const [products,setProducts] = useState([]);

  const [loading,setLoading] = useState(true);




  // ===============================
  // LOAD PRODUCTS
  // ===============================

  useEffect(()=>{

    fetchProducts();

  },[category]);




  const fetchProducts = async()=>{

    try{

      const data =
      await getProducts();


      setProducts(
        data.products || []
      );


    }
    catch(error){

      console.log(
        "Product Loading Error",
        error
      );

    }
    finally{

      setLoading(false);

    }

  };





  // ===============================
  // FILTER CATEGORY
  // ===============================


  const categoryProducts =
  products.filter(

    product =>

    product.category?.toLowerCase()

    ===

    category?.toLowerCase()

  );






return (

<>

<Header />


<div className="category-page">



<div className="category-header">


<Link
to="/"
className="back-btn"
>

← Back To Home

</Link>



<h1>

{category?.toUpperCase()}

 COLLECTION

</h1>



<p>

TOXIC STORE BY PRJ

</p>



</div>






{
loading &&

<h2 className="loading">

Loading Products...

</h2>

}






{
!loading && categoryProducts.length > 0 &&


<div className="product-grid">


{

categoryProducts.map(product=>(


<div

className="product-card"

key={product._id}

>



<Link

to={`/product/${product._id}`}

>


<img

src={
product.image ||
"/images/no-image.png"
}

alt={product.name}

loading="lazy"

/>


</Link>





<h3>

{product.name}

</h3>




<h4>

₹ {product.price}

</h4>





<div className="buttons">



<button

className="wishlist-btn"

onClick={()=>addWishlist(product)}

>

❤️ Wishlist

</button>




<button

className="cart-btn"

onClick={()=>addCart(product)}

>

🛒 Add Cart

</button>



</div>







<Link

to={`/product/${product._id}`}

>


<button

className="buy-btn"

>

Buy Now

</button>


</Link>




</div>


))

}


</div>


}






{
!loading && categoryProducts.length === 0 &&


<div className="empty">


<h2>

No Products Available

</h2>


<p>

Products will be added soon.

</p>


</div>


}



</div>



<Footer />


</>

);


}


export default Category;