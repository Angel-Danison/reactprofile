import { useState } from 'react'
import { Navbar } from 'react-bootstrap'
import CustomNavbar from './Components/Navbar'
import SplashCursor from './component/Splash'
import "./App.css"
import MetaBalls from './Components/Metaballs'
import { About } from './pages/About'
import LightRays from './Components/LightRays'
import { Contact } from './pages/Contact'
import Projects from './pages/Projects'
import { BrowserRouter } from "react-router-dom";
import AppRoutes from "./Allrouters/Routes";
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <CustomNavbar />
        <MetaBalls />
        <SplashCursor />
        <AppRoutes />
        {/* <LightRays/> */}
      </BrowserRouter>
    </>


  )
}

export default App
