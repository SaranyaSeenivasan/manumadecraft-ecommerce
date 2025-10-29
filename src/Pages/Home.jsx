import Categoriesof from "../Component/Categories"
import Dashboard1 from "../Component/Dashboard1"
import Dashboard2 from "../Component/Dashboard2"
import Dashboard3 from "../Component/Dashboard3"
import Dashboard4 from "../Component/Dashboard4"
import Dashboard5 from "../Component/Dashboard5"
import Dashboard6 from "../Component/Dashboard6"
import Dashboard7 from "../Component/Dashboard7"
import Footer from "../Component/Footer"

import Navbar from "../Component/Navbar"
import Reviews from "../Component/Reviews"


function Home(){
  return(
    <div>

        <Navbar/>
        <Dashboard1/>
        <Dashboard2/>
        <Dashboard3/>
        <Dashboard4/>
        <Dashboard5/>
        <Dashboard6/>
        <Dashboard7/>
        <Reviews/>
        <Footer/>
        
    
        
    </div>

  )
}
export default Home