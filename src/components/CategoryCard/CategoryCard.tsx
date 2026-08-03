import "./categoryCard.css";


type Props={
title:string;
}


export default function CategoryCard({title}:Props){

return(

<div className="categoryCard">

{title}

</div>

)

}