
import gojo from "./assets/gojo.jpg";
import img1 from "./assets/2.jpg";
import img2 from "./assets/3.jpg";
import img3 from "./assets/5.jpg";
import Card from "./components/Card";

const App = () => {

  return (
<div className="parent">
<Card user = "Sami" age = {69} button = "Click here" img={gojo} />
<Card user = "Ali" age = {10} button = "Click here" img ={img1}  />
<Card user = "ahmed" age = {22} button = "Click here" img ={img2}  />
<Card user = "saad" age = {232} button = "Click here" img ={img3}  />
 
</div>
  )
}


export default App