
import { Route, Routes } from 'react-router-dom'
import './App.css'
import './bootstrap.min.css'
import Home from './pages/Home'
import Dishes from './pages/Dishes'
import Favourites from './pages/Favourites'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './pages/About'
import Contact from './pages/Contact'

import View from './pages/View'
import Order from './pages/Order'
import UserRecipes from './pages/UserRecipes'







function App() {
  

  return (

    <>
    
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/dishes' element={<Dishes/>}/>
        <Route path='/favourites' element={<Favourites/>}/>
        <Route path='/about' element={<About/>}/>
        
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/view/:id' element={<View/>}/>
         <Route path='/order' element={<Order/>}/>
        <Route path='/user' element={<UserRecipes/>}/>

      </Routes>
      <Footer/>
    </>
  )
}

export default App
