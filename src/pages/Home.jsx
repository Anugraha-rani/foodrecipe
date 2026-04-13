import React from 'react'
import plate from '../assets/plate.png'
import { Link } from 'react-router-dom'
import Header from '../components/Header'
import About from './About'
import Contact from './Contact'





function Home() {
  return (
    <>
    <Header/>
    <div id='home' style={{backgroundColor:"black",height:"100vh"}} className='d-flex  p-5'>
      <div className='row py-5 px-5 mt-5 justify-content-center '>
           <div className="col-md-6  ">
            <h1 className='fs-1 text-light fw-bolder'>Your Daily Dose of <br />Tasty Recipes </h1>
            <p className='mt-3 text-light'>Welcome to your kitchen companion! Explore a world of tasty recipes, simple ingredients, and step-by-step guides to make every meal special. Fuel your body with nutritious and delicious recipes. Fresh ingredients, simple steps, and meals you'll love every day. Cook smart. Eat better. Explore hundreds of easy, healthy, and mouth-watering recipes all in one place.</p>
            <Link className='text-decoration-none btn btn-warning ' to='/dishes'>Recipes</Link>
           </div>
           <div className="col-md-6 px-5 ">
            <img id='spin-image' src={plate} alt="plate" />
           </div>
      </div>

    </div>
    <About/>
    <Contact/>
    </>
  )
}

export default Home