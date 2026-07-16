import { useState, useContext, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";

import { OrderContext } from "../context/OrderContext";

import "../styles/trackOrder.css";


const STATUS_STEPS = [
  "WAITING PAYMENT",
  "PAYMENT SUCCESS",
  "PACKED",
  "SHIPPED",
  "OUT FOR DELIVERY",
  "DELIVERED",
];



function TrackOrder() {


  const { id } = useParams();



  const {
    getOrderById,
    getOrderByTracking
  } = useContext(OrderContext);



  const [search,setSearch] = useState(id || "");

  const [order,setOrder] = useState(null);

  const [loading,setLoading] = useState(false);





  // ===============================
  // SEARCH ORDER
  // ===============================


  const searchOrder = useCallback(async(value)=>{


    const keyword = value.trim();



    if(!keyword){

      alert(
        "Enter Order ID or Tracking ID"
      );

      return;

    }



    try{


      setLoading(true);



      let response;



      try{


        response =
        await getOrderById(keyword);


      }

      catch(error){


        response =
        await getOrderByTracking(keyword);


      }




      setOrder(

        response.order || response

      );



    }


    catch(error){


      console.log(
        "Order Tracking Error:",
        error
      );


      setOrder(null);


    }


    finally{


      setLoading(false);


    }



  },[
    getOrderById,
    getOrderByTracking
  ]);








  // ===============================
  // AUTO SEARCH
  // ===============================


  useEffect(()=>{


    if(id){


      setSearch(id);


      searchOrder(id);


    }


  },[
    id,
    searchOrder
  ]);







  const currentStep =

    order

    ?

    STATUS_STEPS.indexOf(
      order.status
    )

    :

    -1;








return (

<div className="track-page">


<h1>
📦 Track Your Order
</h1>




<div className="track-box">


<input

type="text"

placeholder="Enter Order ID / Tracking ID"

value={search}

onChange={(e)=>
setSearch(e.target.value)
}

/>



<button

onClick={()=>
searchOrder(search)
}

disabled={loading}

>

{
loading
?
"Searching..."
:
"Track Order"
}


</button>



</div>







{
order &&

<div className="order-result">


<h2>
Order Details
</h2>



<div className="order-info">



<p>
<strong>
Order ID:
</strong>

{" "}

{order.orderId}

</p>




<p>
<strong>
Customer:
</strong>

{" "}

{order.customer?.name || "N/A"}

</p>




<p>
<strong>
Phone:
</strong>

{" "}

{order.customer?.phone || "N/A"}

</p>




<p>
<strong>
Address:
</strong>

{" "}

{order.customer?.address || "N/A"}

</p>




<p>
<strong>
Amount:
</strong>

{" "}

₹ {order.amount}

</p>




<p>
<strong>
Payment:
</strong>

{" "}

{order.paymentStatus}

</p>




<p>
<strong>
Tracking ID:
</strong>

{" "}

{order.trackingId || "Waiting For Shipment"}

</p>




<p>

<strong>
Status:
</strong>

<span className="current-status">

{order.status}

</span>

</p>



</div>






<h3>
Order Progress
</h3>




<div className="timeline">


{
STATUS_STEPS.map(
(step,index)=>(


<div

key={step}

className={

`status ${
index <= currentStep
?
"active"
:
""
}`

}

>


<span>
{index+1}
</span>


<p>
{step}
</p>


</div>


)

)

}


</div>



</div>


}







{
!order &&
search &&
!loading &&

<h3 className="not-found">

❌ Order Not Found

</h3>

}



</div>

);


}


export default TrackOrder;