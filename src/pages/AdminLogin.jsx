import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";

import { AdminContext } from "../context/AdminContext";

import "../styles/admin.css";


function AdminLogin(){


  const [username,setUsername] = useState("");

  const [password,setPassword] = useState("");



  const { login } = useContext(AdminContext);


  const navigate = useNavigate();





  const handleLogin = (e) => {


    e.preventDefault();


    const success = login(
      username,
      password
    );



    if(success){


      navigate("/admin");


    }

    else{


      alert(
        "Wrong Username or Password"
      );


    }


  };






  return(


    <div className="admin-login">


      <div className="login-box">



        <h1>
          TOXIC STORE BY PRJ
        </h1>



        <h2>
          Admin Login
        </h2>





        <form onSubmit={handleLogin}>



          <input

            type="text"

            placeholder="Username"

            value={username}

            onChange={(e)=>
              setUsername(e.target.value)
            }

          />





          <input

            type="password"

            placeholder="Password"

            value={password}

            onChange={(e)=>
              setPassword(e.target.value)
            }

          />





          <button type="submit">

            Login

          </button>



        </form>



      </div>


    </div>


  );


}


export default AdminLogin;