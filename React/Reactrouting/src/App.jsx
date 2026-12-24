import Login from "./pages/Login"
import Register from "./pages/register"
import Header from "./components/Header"

import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./components/Home"


function App() {
  

  return (
    <>
    <BrowserRouter>
  <Header/>
  <Routes>
    <Route path="/" element={<Home/>}/>
     <Route path="/Login" element={<Login/>}/>
      <Route path="/Register" element={<Register/>}/>

   
  </Routes>

    </BrowserRouter>
    
      
      
    </>
  )
}

export default App
