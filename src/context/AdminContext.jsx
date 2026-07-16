import { createContext, useState } from "react";


export const AdminContext = createContext();



export function AdminProvider({ children }) {



  const [admin, setAdmin] = useState(() => {


    return localStorage.getItem("adminLogin") === "true";


  });







  function login(username, password) {



    if(
      username === "admin" &&
      password === "123456"
    ){


      localStorage.setItem(
        "adminLogin",
        "true"
      );


      setAdmin(true);


      return true;


    }



    return false;


  }







  function logout(){


    localStorage.removeItem(
      "adminLogin"
    );


    setAdmin(false);


  }







  return (


    <AdminContext.Provider


      value={{


        admin,

        login,

        logout


      }}


    >


      {children}


    </AdminContext.Provider>


  );


}