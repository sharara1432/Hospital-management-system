import React from 'react'
import {BrowserRouter} from 'react-router'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
export default function App() {
  return (
    <>
    <BrowserRouter>
     <Navbar/>
    <Sidebar/>
    </BrowserRouter>
   
    </>
  )
}
