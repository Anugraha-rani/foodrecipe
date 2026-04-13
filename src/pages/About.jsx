import React from 'react'

function About() {
  return (
    <div className='d-flex justify-content-evenly container mt-5 items-center' style={{gap:"30px",height:"100vh"}}>
<div className='d-flex mt-5' style={{gap:"10px"}}>
  <img style={{width:"300px",height:"300px"}}  src="https://i.pinimg.com/originals/45/36/21/453621b62a17ff28a75a92e70db2e15a.jpg" alt="" />
  <img style={{width:"300px",height:"300px"}} className='mt-5' src="https://esmmweighless.com/wp-content/uploads/2019/12/Carolyn-Cooking-Blog.jpg" alt="" />
</div>
<div>
  <h3 className='text-warning fw-bold fs-3'>About Us</h3>
  <p className='fw-bold fs-5 mt-5'>Welcome to Foodie</p>
  <p className='mt-5'>Here you'll find easy-to-follow recipes, from quick weekday meals to special occasion dishes, all tested and beginner-friendly.</p>
  <button className='btn btn-warning'>Read More...</button>
</div>

    </div>
  )
}

export default About