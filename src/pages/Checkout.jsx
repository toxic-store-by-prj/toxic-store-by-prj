import { useContext, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { CartContext } from "../context/CartContext";
import { OrderContext } from "../context/OrderContext";

import "../styles/checkout.css";


function Checkout(){


  const navigate = useNavigate();

  const location = useLocation();



  const { cart, clearCart } =
    useContext(CartContext);



  const { createOrder } =
    useContext(OrderContext);



  const [loading,setLoading] =
    useState(false);







  // ======================================
  // PRODUCTS (BUY NOW / CART)
  // ======================================


  const buyProduct =
    location.state?.product;



  const checkoutProducts =
    location.state?.products;



  const products =

    buyProduct

    ? 

    [buyProduct]

    :

    checkoutProducts?.length

    ?

    checkoutProducts

    :

    cart;









  // ======================================
  // CUSTOMER DETAILS
  // ======================================


  const [customer,setCustomer] = useState({

    name:"",
    phone:"",
    address:"",
    pincode:""

  });






  const handleChange=(e)=>{


    const {

      name,

      value

    } = e.target;



    setCustomer(prev=>({

      ...prev,

      [name]:value

    }));


  };








  // ======================================
  // TOTAL AMOUNT
  // ======================================


  const totalAmount = products.reduce(

    (sum,item)=>

      sum +

      item.price *

      (item.qty || 1),

    0

  );








  // ======================================
  // FORMAT PRODUCT
  // ======================================


  const formattedProducts =

  products.map(item=>({


    product:
    item._id,


    productCode:
    item.productCode || "",


    name:
    item.name,


    image:
    item.image,


    category:
    item.category || "",


    price:
    item.price,


    quantity:
    item.qty || 1


  }));









  // ======================================
  // CREATE ORDER
  // ======================================


  const handleOrder = async()=>{


    if(products.length===0){


      alert(
        "No products selected"
      );


      return;


    }






    if(

      !customer.name ||

      !customer.phone ||

      !customer.address ||

      !customer.pincode

    ){


      alert(
        "Please fill delivery details"
      );


      return;


    }







    try{


      setLoading(true);





      const response =

      await createOrder({


        customer,


        products:
        formattedProducts,


        amount:
        totalAmount,


        paymentMethod:
        "ONLINE",


        paymentStatus:
        "PENDING",


        status:
        "WAITING PAYMENT"


      });







      const mongoOrderId =

      response.order?._id ||

      response._id;







      const trackingId =

      response.order?.orderId ||

      response.orderId;








      // CLEAR CART ONLY CART ORDER

      if(!buyProduct){

        clearCart();

      }







      navigate(

        "/payment",

        {


          state:{


            orderId:
            mongoOrderId,


            trackingId,


            amount:
            totalAmount,


            customer,


            products:
            formattedProducts


          }


        }


      );




    }


    catch(error){


      console.error(

        "Order Error:",

        error

      );


      alert(

        "Order Creation Failed"

      );


    }


    finally{


      setLoading(false);


    }


  };









  return(


    <div className="checkout">


      <h1>
        Checkout
      </h1>





      <input

        name="name"

        placeholder="Full Name"

        value={customer.name}

        onChange={handleChange}

      />





      <input

        name="phone"

        placeholder="Phone Number"

        value={customer.phone}

        onChange={handleChange}

      />





      <textarea

        name="address"

        placeholder="Delivery Address"

        value={customer.address}

        onChange={handleChange}

      />





      <input

        name="pincode"

        placeholder="Pincode"

        value={customer.pincode}

        onChange={handleChange}

      />







      <div className="payment-box">


        <h2>
          Payment Summary
        </h2>



        <p>
          Payment:
          <strong>
            Online Payment
          </strong>
        </p>



        <p>
          UPI / Card / Net Banking
        </p>




        <h2>

          ₹ {totalAmount}

        </h2>



      </div>







      <button

        className="checkout-btn"

        onClick={handleOrder}

        disabled={loading}

      >


        {

          loading

          ?

          "Creating Order..."

          :

          "Proceed To Payment"

        }


      </button>



    </div>


  );


}


export default Checkout;