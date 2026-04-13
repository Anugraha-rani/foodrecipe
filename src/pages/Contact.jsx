import React from 'react'



function Contact() {
  return (
    <>
    <div className='container d-flex flex-column' style={{marginTop:"-130px"}}>
    <h3 className='text-warning fs-3 fw-bold'>Contact Us</h3>
      <input type="text" placeholder='Enter your name' className='form-control' />
      <textarea className='mt-3' name="" id=""></textarea>
      <button className='btn btn-warning mt-5'>Send</button>

    </div>
    </>
  )
}

export default Contact