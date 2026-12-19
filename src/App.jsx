import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './NavBar/NavBar'
import LoginDashboard from './Dashboard/LoginDashboard'
import ApplicationProvider from './Context/ApplicationProvider'
import AddApplication from './AddApplication/AddApplication'

function App() {
  return (
    <ApplicationProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<LoginDashboard />} />
          <Route path="/addapplication" element={<AddApplication />} />
        </Routes>
      </BrowserRouter>
    </ApplicationProvider>
  )
}

export default App
