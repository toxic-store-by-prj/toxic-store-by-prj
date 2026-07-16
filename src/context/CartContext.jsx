import { createContext, useState, useEffect } from "react";


export const CartContext = createContext();



export function CartProvider({ children }) {


  const [cart,setCart] = useState(()=>{

    const savedCart =
      localStorage.getItem("cart");


    return savedCart
      ? JSON.parse(savedCart)
      : [];

  });






  // ===============================
  // SAVE CART
  // ===============================

  useEffect(()=>{


    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    );


  },[cart]);








  // ===============================
  // ADD CART
  // ===============================

  const addCart = (product)=>{


    setCart(prevCart=>{


      const existing =

      prevCart.find(

        item =>

        item._id === product._id

      );




      if(existing){


        return prevCart.map(item=>


          item._id === product._id

          ?

          {

            ...item,

            qty:
            (item.qty || 1)+
            (product.qty || 1)

          }


          :

          item


        );


      }




      return [

        ...prevCart,

        {

          ...product,

          qty:
          product.qty || 1

        }

      ];


    });


  };









  // ===============================
  // REMOVE PRODUCT
  // ===============================


  const removeCart=(id)=>{


    setCart(prev=>

      prev.filter(

        item=>

        item._id !== id

      )

    );


  };









  // ===============================
  // INCREASE QTY
  // ===============================


  const increaseQty=(id)=>{


    setCart(prev=>

      prev.map(item=>


        item._id === id

        ?

        {

          ...item,

          qty:
          (item.qty || 1)+1

        }


        :

        item


      )

    );


  };









  // ===============================
  // DECREASE QTY
  // ===============================


  const decreaseQty=(id)=>{


    setCart(prev=>

      prev.map(item=>


        item._id === id && item.qty > 1

        ?

        {

          ...item,

          qty:item.qty-1

        }


        :

        item


      )

    );


  };









  // ===============================
  // CLEAR CART
  // ===============================


  const clearCart=()=>{


    setCart([]);

    localStorage.removeItem("cart");


  };









  return(

    <CartContext.Provider

      value={{

        cart,

        addCart,

        removeCart,

        increaseQty,

        decreaseQty,

        clearCart

      }}

    >

      {children}

    </CartContext.Provider>

  );


}