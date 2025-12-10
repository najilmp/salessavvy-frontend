import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Register from './Components/Register'
import Login from './Components/Login'
import Products from './Components/Products'
import Cart from './Components/Cart'
import OrderHistory from './Components/OrderHistory'
import AdminDashboard from './Components/AdminDashboard'
import ManageUsers from './Components/ManageUsers'
import ManageProducts from './Components/ManageProducts'
import AdminBusiness from './Components/AdminBusiness'

function App() {
  return (
    <Routes>
        <Route path="/" element={<Register/>} />
        <Route path="/login" element={<Login />} />
        <Route path='/products' element={<Products />} />
        <Route path='/cart' element={<Cart />} />
        <Route path='/orders' element={<OrderHistory />} />
        <Route path="/dashboard" element={<AdminDashboard />} />
        <Route path="/manage-users" element={<ManageUsers />} />
        <Route path="/manage-products" element={<ManageProducts />} />
        <Route path="/analytics" element={<AdminBusiness />} />
    </Routes>
  )
}

export default App