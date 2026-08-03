import { useState } from "react";

import banner1 from "../assets/banner1.jpg";
import aadhar from "../assets/Aadhar.jpg";
import farmer from "../assets/farmerid1.jpg";
import pan from "../assets/pan1.jpg";
import voter from "../assets/voter1.jpg";
import ayushman from "../assets/ayushamancard.jpg";
import abha from "../assets/abhacard1.jpg";
import eshram from "../assets/eshramcard.jpg";


export default function Admin() {


  const [title,setTitle] = useState("");

  const [category,setCategory] = useState("CSC");

  const [price,setPrice] = useState("");

  const [image,setImage] = useState("");



  const images = [

    {
      name:"CSC Banner",
      image:banner1
    },

    {
      name:"Aadhar Banner",
      image:aadhar
    },

    {
      name:"Farmer Banner",
      image:farmer
    },

    {
      name:"PAN Banner",
      image:pan
    },

    {
      name:"Voter Banner",
      image:voter
    },

    {
      name:"Ayushman Card",
      image:ayushman
    },

    {
      name:"Abha Card",
      image:abha
    },

    {
      name:"E-Shram Card",
      image:eshram
    }

  ];





  const addBanner = (e:React.FormEvent)=>{

    e.preventDefault();



    const newBanner = {


      id:String(Date.now()),

      title:title,

      category:category,

      price:Number(price),

      image:image


    };



    console.log(newBanner);



    alert("Banner Added Successfully");



    setTitle("");

    setCategory("CSC");

    setPrice("");

    setImage("");



  };







  return (


    <div style={box}>


      <h1 style={head}>
        Admin Panel
      </h1>





      <form onSubmit={addBanner}>



        <input

        placeholder="Banner Title"

        value={title}

        onChange={(e)=>
          setTitle(e.target.value)
        }

        style={input}

        required

        />







        <select

        value={category}

        onChange={(e)=>
          setCategory(e.target.value)
        }

        style={input}

        >


          <option>CSC</option>

          <option>Aadhar</option>

          <option>Farmer</option>

          <option>Voter</option>

          <option>PAN</option>

          <option>Ayushman Card</option>

          <option>Abha Card</option>

          <option>E-Shram Card</option>


        </select>







        <input

        type="number"

        placeholder="Banner Price"

        value={price}

        onChange={(e)=>
          setPrice(e.target.value)
        }

        style={input}

        required

        />








        <select

        value={image}

        onChange={(e)=>
          setImage(e.target.value)
        }

        style={input}

        required

        >



          <option value="">
            Select Banner Image
          </option>




          {
            images.map((img)=>(


              <option

              key={img.name}

              value={img.image}

              >

              {img.name}

              </option>


            ))
          }



        </select>








        {
          image &&


          <img

          src={image}

          width="250"

          alt="preview"

          style={{
            borderRadius:"10px",
            display:"block",
            margin:"20px auto"
          }}

          />


        }







        <button

        type="submit"

        style={button}

        >

        Add Banner


        </button>





      </form>



    </div>


  );

}







const box={

maxWidth:"600px",

margin:"40px auto",

padding:"30px",

background:"#fff",

borderRadius:"15px",

boxShadow:"0 10px 20px #ccc"

};




const head={

textAlign:"center" as const,

color:"#0d6efd"

};




const input={

width:"100%",

padding:"12px",

margin:"15px 0",

borderRadius:"8px",

border:"1px solid #ccc"

};




const button={

width:"100%",

padding:"15px",

background:"#0d6efd",

color:"white",

border:"none",

borderRadius:"10px",

fontSize:"18px",

cursor:"pointer"

};