import { useContext } from "react";
import { Link } from "react-router-dom";

import { WishlistContext } from "../context/WishlistContext";

import "../styles/wishlist.css";


function Wishlist(){


  const {

    wishlist,

    removeFromWishlist

  } = useContext(WishlistContext);






  return(


    <div className="wishlist-page">



      <h1>

        My Wishlist ❤️

      </h1>








      {

      wishlist.length === 0 ?



      (

        <div className="empty-wishlist">


          <h2>

            Wishlist Empty 😔

          </h2>


          <Link to="/">

            Continue Shopping

          </Link>


        </div>


      )



      :



      (


      <div className="wishlist-grid">



        {

        wishlist.map(item=>(



          <div

            className="wishlist-card"

            key={item.id}

          >





            <img

              src={item.image}

              alt={item.name}

            />






            <h3>

              {item.name}

            </h3>






            <p>

              ₹ {item.price}

            </p>








            <Link

              to={`/product/${item.id}`}

              className="view-btn"

            >

              View Product

            </Link>







            <button

              className="remove-btn"

              onClick={()=>removeFromWishlist(item.id)}

            >

              Remove

            </button>





          </div>



        ))

        }



      </div>


      )

      }




    </div>


  );


}


export default Wishlist;