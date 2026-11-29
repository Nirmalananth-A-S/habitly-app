import React from 'react'
import { Route, Routes, BrowserRouter } from 'react-router-dom'
import Home from '../src/pages/Home'
import Habits from '../src/pages/Habits'


const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/app' element={<Habits />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App