import { createContext, useState, useEffect } from "react";


export const WishlistContext = createContext();



export function WishlistProvider({ children }) {



  const [wishlist, setWishlist] = useState(() => {


    const savedWishlist = localStorage.getItem("wishlist");


    return savedWishlist
      ? JSON.parse(savedWishlist)
      : [];


  });







  // Save Wishlist

  useEffect(() => {


    localStorage.setItem(

      "wishlist",

      JSON.stringify(wishlist)

    );


  }, [wishlist]);







  // Add Wishlist

  function addWishlist(product) {


    const exist = wishlist.find(

      (item) => item.id === product.id

    );



    if(!exist){


      setWishlist([

        ...wishlist,

        product

      ]);


    }


  }







  // Remove Wishlist

  function removeWishlist(id) {


    setWishlist(

      wishlist.filter(

        (item)=> item.id !== id

      )

    );


  }







  return (


    <WishlistContext.Provider


      value={{


        wishlist,

        addWishlist,

        removeWishlist


      }}


    >


      {children}


    </WishlistContext.Provider>


  );


}