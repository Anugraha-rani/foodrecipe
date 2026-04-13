import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from 'react-router-dom';
import { FaUtensils } from "react-icons/fa";
import { FaHeart } from "react-icons/fa";
import { Badge } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import {searchItems} from '../redux/slices/itemSlice'




function Header({insideItems}) {
  const userFavorites=useSelector(state=>state.favouriteReducer)
  const dispatch=useDispatch()
  return (
    
    <>
    <Navbar expand="lg" style={{backgroundColor:"black"}}>
      <Container>
        <Link className='text-decoration-none text-light fs-4 fw-bold' to='/'>Foodie <FaUtensils className='text-warning'/></Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto ">
            {
           insideItems && <Nav.Item className='me-3'> <input type="text" onChange={e=>dispatch(searchItems(e.target.value))} placeholder='Search products here!!!'  className='form-control' />
           </Nav.Item>}
            <Link to='/' className=' text-light text-decoration-none fw-bold me-3'>Home</Link>
            <Link to='/about' className=' text-light text-decoration-none me-3 fw-bold'>About</Link>
            <Link to='/contact' className=' text-light text-decoration-none me-3  fw-bold'>Contact</Link>
            <Link to='/favourites' className=' text-light text-decoration-none me-3  fw-bold'>Favorites <FaHeart  className='text-danger fs-5 ms-1'/><Badge bg="secondary" className='ms-2'>{userFavorites?.length}</Badge></Link>
            <Link to='/user' className=' text-light text-decoration-none me-3  fw-bold'>User Recipes </Link>


            
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </>
  )
}

export default Header