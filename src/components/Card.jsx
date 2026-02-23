

 const Card = (props) => {

 return (
<div className="cardstyle">
 <img src={props.img} alt="img" /> 
   <h2> {props.user} </h2>
   <p> {props.age} </p>
   <button> {props.button}</button>

 </div>
 ) 
}


export default Card