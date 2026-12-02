import React,{useState} from 'react'
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom'
import Navbar from './components/Navbar'
import Products from './pages/Products'
import Login from './pages/Login'
import Register from './pages/Register'
import AdminProducts from './pages/AdminProducts'
import Cart from './pages/Cart'
function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));
  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser}  />
      <Routes>
          <Route path='/' element={<Products  />} />
          <Route path='/login' element={<Login setUser={setUser} />} />
          <Route path='/register' element={<Register setUser={setUser} />} />
          <Route path='/admin' element={user?.isAdmin ? <AdminProducts /> : <Navigate to="/" />} />
          <Route path='/cart' element={user?<Cart />:<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App