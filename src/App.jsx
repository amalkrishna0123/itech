import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import Navbar from './components/Navbar/Navbar'
import Home from './components/Home/Home'
import { ReactLenis } from 'lenis/react'
import { cancelFrame, frame } from 'framer-motion'
import { useEffect, useRef } from 'react'


function App() {

  const lenisRef = useRef(null)

  useEffect(() => {
    function update(data) {
      const time = data.timestamp
      lenisRef.current?.lenis?.raf(time)
    }

    frame.update(update, true)

    return () => cancelFrame(update)
  }, [])

  return (
    <ReactLenis root options={{ autoRaf: false }} ref={lenisRef}>
      <Router>
        <Navbar/>
        <Routes>
            <Route path='/' element={<Home/>}/>
        </Routes>
      </Router>
    </ReactLenis>
  )
}

export default App
