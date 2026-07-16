import { useContext } from "react";
import { Link } from "react-router-dom";

import { CartContext } from "../context/CartContext";

import "../styles/cart.css";


function Cart() {


  const {

    cart,
    removeCart,
    increaseQty,
    decreaseQty

  } = useContext(CartContext);





  // ======================================
  // TOTAL PRICE
  // ======================================

  const total = cart.reduce(

    (sum, item) =>

      sum +

      item.price *

      (item.qty || 1),

    0

  );







  return (


    <div className="cart-page">


      <h1>
        Shopping Cart 🛒
      </h1>





      {
        cart.length === 0 ?


        (

          <div className="empty-cart">


            <h2>
              Cart Empty
            </h2>



            <Link to="/">

              Continue Shopping

            </Link>


          </div>


        )

        :


        (


          <>


            <div className="cart-list">


              {
                cart.map((item)=>(


                  <div

                    className="cart-card"

                    key={item._id}

                  >



                    <img

                      src={item.image}

                      alt={item.name}

                      className="cart-image"

                    />






                    <div className="cart-details">


                      <h3>

                        {item.name}

                      </h3>





                      <p>

                        ₹ {item.price}

                      </p>







                      <div className="quantity-control">


                        <button

                          onClick={()=>

                            decreaseQty(item._id)

                          }

                        >

                          -

                        </button>





                        <span>

                          {item.qty || 1}

                        </span>





                        <button

                          onClick={()=>

                            increaseQty(item._id)

                          }

                        >

                          +

                        </button>


                      </div>








                      <button

                        className="delete-btn"

                        onClick={()=>

                          removeCart(item._id)

                        }

                      >

                        Delete

                      </button>





                    </div>



                  </div>


                ))

              }


            </div>









            <div className="cart-summary">


              <h2>

                Total : ₹ {total}

              </h2>







              <Link

                to="/checkout"

                state={{

                  products: cart,

                  amount: total

                }}

              >


                <button

                  className="checkout-btn"

                >

                  Proceed To Checkout

                </button>


              </Link>



            </div>





          </>


        )

      }




    </div>


  );


}


export default Cart;