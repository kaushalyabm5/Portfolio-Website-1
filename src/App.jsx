import React, { useEffect } from 'react'
import HomePage from './Componenets/Home/HomePage'
import Navbar from './Componenets/Navbar'
import { lenis } from "./utils/lenis";

const App = () => {


  useEffect(() => {
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
  }, []);

  return (
    <div>
      <Navbar />
      <HomePage />
    </div>
  )
}

export default App