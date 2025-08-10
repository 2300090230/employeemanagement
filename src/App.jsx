import React from 'react'
import AdminNavBar from './admin/AdminNavBar'
import { BrowserRouter } from 'react-router-dom'
import EmployeeNavBar from './employee/EmployeeNavBar'

export default function App() {
  return (
    <div>
     <BrowserRouter>
     {/* <AdminNavBar/> */}
     <EmployeeNavBar/>
     </BrowserRouter>
    </div>
  )
}
