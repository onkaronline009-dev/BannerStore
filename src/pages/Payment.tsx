import { useState } from "react";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function Payment() {

  const [paid, setPaid] = useState(false);


  const startPayment = () => {


    const options = {

      key: import.meta.env.VITE_RAZORPAY_KEY_ID,

      amount: 2000,

      currency: "INR",

      name: "BannerStore",

      description: "HD Banner Purchase",


      handler: function (response: any) {

        console.log(response);


        alert("Payment Successful ✅");


        setPaid(true);

      },


      prefill: {

        name: "Customer",

        email: "customer@gmail.com",

        contact: "9999999999",

      },


      notes: {

        product: "Banner Download"

      },


      theme: {

        color: "#0d6efd",

      },

    };



    const razorpay = new window.Razorpay(options);


    razorpay.open();


  };



  return (

    <div

      style={{

        maxWidth:"700px",

        margin:"50px auto",

        background:"#fff",

        padding:"30px",

        borderRadius:"15px",

        boxShadow:"0 0 15px rgba(0,0,0,.2)",

        textAlign:"center"

      }}

    >


      <h1>
        Payment
      </h1>



      <h2>
        Banner Price : ₹20
      </h2>



      <p>
        Pay securely using Razorpay
      </p>



      <button

        onClick={startPayment}


        style={{

          width:"100%",

          padding:"15px",

          background:"#000",

          color:"white",

          border:"none",

          borderRadius:"10px",

          fontSize:"18px",

          cursor:"pointer"

        }}

      >

        💳 Pay ₹20 Now

      </button>




      {

        paid &&

        <button

          onClick={()=>{

            alert("Banner Download Started");

          }}


          style={{

            width:"100%",

            padding:"15px",

            marginTop:"20px",

            background:"green",

            color:"white",

            border:"none",

            borderRadius:"10px",

            fontSize:"18px",

            cursor:"pointer"

          }}

        >

          ⬇ Download Banner

        </button>


      }



    </div>

  );

}