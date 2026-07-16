import { useContext } from "react";

import { OrderContext } from "../context/OrderContext";

import "../styles/admin.css";



function Dashboard() {


  const { orders = [] } = useContext(OrderContext);



  const totalSales = orders.reduce(

    (total, order) =>

      total + Number(order.amount || 0),

    0

  );



  return (


    <div className="admin-page">


      <h1>
        Admin Dashboard
      </h1>




      <div className="dashboard-cards">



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
            Order Status
          </h2>

          <h1>
            Active
          </h1>

        </div>




      </div>




    </div>


  );


}



export default Dashboard;