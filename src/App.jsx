import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import NavBar from './NavBar/NavBar'
import LoginDashboard from './Dashboard/LoginDashboard'
import ApplicationProvider from './Context/ApplicationProvider'
import AddApplication from './AddApplication/AddApplication'
import Status from './Status/Status'
import DetailsModal from './DeatilsModal/DetailsModal'

function App() {
  return (
    <ApplicationProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route path="/" element={<LoginDashboard />} />
          <Route path="/addapplication" element={<AddApplication />} />
          <Route path="/status/:status" element={<Status/>} />
          <Route path="/DetailModal/:id" element={<DetailsModal/>} />
        </Routes>
      </BrowserRouter>
    </ApplicationProvider>
  )
}

export default App
