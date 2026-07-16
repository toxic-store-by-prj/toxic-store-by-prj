import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";

import { OrderContext } from "../context/OrderContext";
import { AdminContext } from "../context/AdminContext";

import "../styles/admin.css";


function AdminDashboard(){


  const { orders=[] } = useContext(OrderContext);

  const { logout } = useContext(AdminContext);

  const navigate = useNavigate();




  // PRODUCTS COUNT

  let products=[];


  try{


    const savedProducts =

      localStorage.getItem("products");


    products = savedProducts

      ? JSON.parse(savedProducts)

      : [];


  }

  catch(error){


    products=[];


  }







  // SALES

  const totalSales = orders.reduce(

    (sum,order)=>

      sum + Number(order.amount || 0),

    0

  );






  // STATUS COUNT


  const pendingOrders = orders.filter(

    order =>

    order.status === "WAITING PAYMENT"

  ).length;





  const deliveredOrders = orders.filter(

    order =>

    order.status === "DELIVERED"

  ).length;







  const handleLogout=()=>{


    logout();

    navigate("/admin-login");


  };







  return(



    <div className="admin-page">





      <div className="admin-header">


        <h1>

          TOXIC STORE BY PRJ

          <br/>

          Admin Dashboard

        </h1>



        <button

          className="logout-btn"

          onClick={handleLogout}

        >

          Logout

        </button>



      </div>









      <div className="dashboard-cards">






        <div className="admin-card">


          <h2>

            Total Products

          </h2>


          <h1>

            {products.length}

          </h1>


        </div>









        <div className="admin-card">


          <h2>

            Total Orders

          </h2>


          <h1>

            {orders.length}

          </h1>


        </div>









        <div className="admin-card">


          <h2>

            Total Sales

          </h2>


          <h1>

            ₹ {totalSales}

          </h1>


        </div>









        <div className="admin-card">


          <h2>

            Pending Orders

          </h2>


          <h1>

            {pendingOrders}

          </h1>


        </div>









        <div className="admin-card">


          <h2>

            Delivered Orders

          </h2>


          <h1>

            {deliveredOrders}

          </h1>


        </div>






      </div>









      <div className="admin-links">





        <Link to="/admin/products">

          📦 Manage Products

        </Link>







        <Link to="/admin/orders">

          🚚 Manage Orders

        </Link>







        <Link to="/">

          🏠 View Website

        </Link>





      </div>






    </div>



  );


}



export default AdminDashboard;