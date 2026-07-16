import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import Header from "../components/Header";
import HeroSlider from "../components/HeroSlider";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";

import "../styles/home.css";


// ======================================
// CATEGORY DATA
// ======================================

const categories = [

  {
    name: "Shirts",
    link: "shirts",
    image:
      "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=1200&auto=format&fit=crop"
  },

  {
    name: "T-Shirts",
    link: "tshirts",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1200&auto=format&fit=crop"
  },

  {
    name: "Jeans",
    link: "jeans",
    image:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&auto=format&fit=crop"
  },

  {
    name: "Baggy",
    link: "baggy",
    image:
      "https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=1200&auto=format&fit=crop"
  },

  {
    name: "Jorts",
    link: "jorts",
    image:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&auto=format&fit=crop"
  },

  {
    name: "Shoes",
    link: "shoes",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200&auto=format&fit=crop"
  }

];




// ======================================
// HOME COMPONENT
// ======================================

function Home(){


  const navigate = useNavigate();


  const [orderId,setOrderId] = useState("");




  // ======================================
  // TRACK ORDER
  // ======================================

  const handleTrack = ()=>{


    const id =
    orderId.trim();



    if(!id){

      alert(
        "Please enter Order ID"
      );

      return;

    }



    navigate(
      `/track-order/${id}`
    );


  };





  return(

    <>


      <Header />


      <HeroSlider />




      {/* WELCOME */}


      <section className="welcome-section">


        <h1>
          TOXIC STORE BY PRJ
        </h1>


        <p>
          STYLE BEYOND FASHION
        </p>


      </section>





      {/* CATEGORY */}


      <section className="category-banner">


        {
          categories.map((category)=>(


            <Link

              key={category.link}

              to={`/category/${category.link}`}

              className="category-box"

            >


              <img

                src={category.image}

                alt={category.name}

                loading="lazy"

              />



              <div className="overlay">


                <h2>

                  {category.name}

                </h2>



                <p>

                  View Collection →

                </p>


              </div>



            </Link>


          ))

        }


      </section>





      {/* TRACK ORDER */}


      <section className="tracking-section">


        <h2>
          Track Your Order
        </h2>



        <p>
          Enter your Order ID to check delivery status.
        </p>



        <div className="tracking-box">


          <input

            type="text"

            placeholder="Example: PRJ10001"

            value={orderId}

            onChange={(e)=>
              setOrderId(e.target.value)
            }


            onKeyDown={(e)=>{


              if(e.key==="Enter"){

                handleTrack();

              }


            }}

          />



          <button
            onClick={handleTrack}
          >

            Track Order

          </button>



        </div>



      </section>





      <ContactSection />


      <Footer />


      <WhatsAppButton />


    </>


  );


}


export default Home;