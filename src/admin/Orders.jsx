import { useContext, useState, useEffect } from "react";

import {
  getAllOrdersAPI,
  updateTracking
} from "../services/orderService";

import { OrderContext } from "../context/OrderContext";

import "../styles/admin.css";



function Orders(){


const {

  orders,
  setOrders

} = useContext(OrderContext);



const [tracking,setTracking] = useState({});






// ======================================
// LOAD ORDERS
// ======================================

useEffect(()=>{

loadOrders();

},[]);





const loadOrders = async()=>{

try{


const data =
await getAllOrdersAPI();


setOrders(
data.orders || []
);


}

catch(error){

console.log(error);

}


};








// ======================================
// UPDATE STATUS
// ======================================


const updateStatus = async(
id,
status
)=>{


try{


await updateTracking(

id,

{

status

}

);



loadOrders();


}

catch(error){

console.log(error);

}



};










// ======================================
// SAVE TRACKING
// ======================================


const saveTracking = async(order)=>{


const trackingId =

tracking[order._id];



if(!trackingId){

alert(
"Enter Tracking ID"
);

return;

}




try{


await updateTracking(

order._id,

{

trackingId,

status:"SHIPPED"

}

);



alert(
"Tracking Updated"
);



loadOrders();



}

catch(error){


console.log(error);


}



};








return(

<div className="admin-page">


<h1>
Manage Orders
</h1>




<table className="product-table">


<thead>

<tr>

<th>
Order ID
</th>


<th>
Customer
</th>


<th>
Products
</th>


<th>
Amount
</th>


<th>
Payment
</th>


<th>
Tracking
</th>


<th>
Status
</th>


</tr>

</thead>





<tbody>


{

orders.length===0 ?


<tr>

<td colSpan="7">

No Orders Found

</td>

</tr>


:

orders.map(order=>(



<tr key={order._id}>


<td>

{order.orderId}

</td>





<td>

<b>

{order.customer?.name}

</b>

<br/>

{order.customer?.phone}

</td>






<td>


{

order.products

?.map(

item=>item.name

)

.join(", ")


}


</td>







<td>

₹ {order.amount}

</td>







<td>

{order.paymentStatus}

</td>







<td>


<input


type="text"


placeholder="DTDC Tracking ID"


value={

tracking[order._id]

||

order.trackingId

||

""

}



onChange={(e)=>


setTracking({

...tracking,

[order._id]:

e.target.value


})


}


/>




<button

onClick={()=>saveTracking(order)}

>

Save

</button>



</td>







<td>



<select


value={order.status}


onChange={(e)=>

updateStatus(

order._id,

e.target.value

)


}


>



<option>
WAITING PAYMENT
</option>


<option>
PAYMENT SUCCESS
</option>


<option>
PACKED
</option>


<option>
SHIPPED
</option>


<option>
OUT FOR DELIVERY
</option>


<option>
DELIVERED
</option>



</select>



</td>





</tr>



))


}



</tbody>



</table>


</div>


);


}


export default Orders;