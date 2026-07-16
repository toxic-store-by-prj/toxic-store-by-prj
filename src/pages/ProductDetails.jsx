import { Link, useNavigate, useParams } from "react-router-dom";
import { useContext, useEffect, useState } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";

import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";

import { getProduct } from "../services/productService";

import "../styles/productDetails.css";


function ProductDetails() {


  const { id } = useParams();

  const navigate = useNavigate();



  const { addCart } =
    useContext(CartContext);


  const { addWishlist } =
    useContext(WishlistContext);




  const [product,setProduct] = useState(null);

  const [loading,setLoading] = useState(true);

  const [quantity,setQuantity] = useState(1);





  // ===============================
  // LOAD PRODUCT
  // ===============================

  useEffect(()=>{

    loadProduct();

  },[id]);





  const loadProduct = async()=>{

    try{

      const data =
      await getProduct(id);


      setProduct(
        data.product
      );


    }

    catch(error){

      console.log(
        "Product Fetch Error",
        error
      );

      setProduct(null);

    }

    finally{

      setLoading(false);

    }

  };







  // ===============================
  // BUY NOW
  // ===============================


  const handleBuyNow = ()=>{


    navigate(
      "/checkout",
      {

        state:{

          product:{
            ...product,
            qty:quantity
          }

        }

      }
    );


  };









  if(loading){

    return(

      <>

      <Header />

      <div className="product-details-page">

        <h2>
          Loading Product...
        </h2>

      </div>

      <Footer />

      </>

    );

  }







  if(!product){


    return(

      <>

      <Header />


      <div className="product-details-page">


      <div className="not-found">


      <h2>
        Product Not Found
      </h2>


      <Link to="/">
        ← Back To Home
      </Link>


      </div>


      </div>


      <Footer />


      </>

    );


  }








return(

<>


<Header />



<div className="product-details-page">





{/* IMAGE */}

<div className="product-image-section">


<img

src={
product.image ||
"/images/no-image.png"
}

alt={product.name}

className="main-product-image"

/>


</div>







{/* DETAILS */}


<div className="product-info-section">


<h1>

{product.name}

</h1>





<h2>

₹ {product.price}

</h2>





{
product.discount > 0 &&

<p>

Discount:
{product.discount}%

</p>

}







<p>

<strong>
Category:
</strong>

{" "}

{product.category}

</p>







<p>

<strong>
Stock:
</strong>

{" "}

{product.stock}

</p>







<p>

{product.description}

</p>







{/* SIZE */}


{
product.sizes?.length > 0 &&

<div>

<h4>
Select Size
</h4>


<select>

{

product.sizes.map(size=>(

<option key={size}>

{size}

</option>

))

}

</select>


</div>

}









{/* QUANTITY */}


<div className="quantity-box">


<button

onClick={()=>{

if(quantity>1)

setQuantity(quantity-1)

}}

>

-

</button>



<span>

{quantity}

</span>



<button

onClick={()=>setQuantity(quantity+1)}

>

+

</button>



</div>









<div className="product-actions">





<button

className="wishlist-btn"

onClick={()=>addWishlist(product)}

>

❤️ Wishlist

</button>







<button

className="cart-btn"

onClick={()=>addCart({

...product,

qty:quantity

})}

>

🛒 Add To Cart

</button>








<button

className="buy-btn"

onClick={handleBuyNow}

>

Buy Now

</button>





</div>







<Link to="/">

← Continue Shopping

</Link>




</div>






</div>



<Footer />



</>


);


}


export default ProductDetails;