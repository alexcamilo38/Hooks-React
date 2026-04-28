//import React from 'react'
import Login from './Components/login'
import Home from './Components/Home'

const App = () => {
  return (
    <>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
      
    </>
  )
}

export default App
