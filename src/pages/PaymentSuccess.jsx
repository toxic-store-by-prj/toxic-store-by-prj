import { useNavigate } from "react-router-dom";
import "../styles/payment.css";


function PaymentSuccess(){

const navigate = useNavigate();


return(

<div className="payment-page">

<div className="payment-box success-box">


<h1>
✅ Payment Successful
</h1>


<h2>
Thank You For Shopping
</h2>


<p>
Your order has been confirmed.
</p>


<p>
TOXIC STORE BY PRJ
</p>


<button
className="pay-btn"
onClick={()=>navigate("/")}
>

Continue Shopping

</button>


</div>

</div>

);

}


export default PaymentSuccess;