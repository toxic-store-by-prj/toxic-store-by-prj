import { useNavigate } from "react-router-dom";
import "../styles/payment.css";


function PaymentFailed(){

const navigate = useNavigate();


return(

<div className="payment-page">


<div className="payment-box failed-box">


<h1>
❌ Payment Failed
</h1>


<h2>
Something went wrong
</h2>


<p>
Your payment was not completed.
</p>



<button
className="pay-btn"
onClick={()=>navigate("/cart")}
>

Try Again

</button>



<button
className="complete-btn"
onClick={()=>navigate("/")}

>

Home

</button>


</div>


</div>

);


}


export default PaymentFailed;