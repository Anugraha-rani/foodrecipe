import React from 'react'
import { Link } from 'react-router-dom'
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { IoIosSend } from "react-icons/io";


function Footer() {
  return (
    <div className='d-flex justify-content-evenly p-5 bg-black mt-5'>
      <div className='d-flex flex-column w-25'>
         <h3 className='text-warning'>Company</h3> 
         <Link className='text-decoration-none text-white'>About Us</Link>
        <Link className='text-decoration-none text-white'>Contact Us</Link>
        <Link className='text-decoration-none text-white'>Privacy Policy</Link>
        <Link className='text-decoration-none text-white'>Terms & Conditions</Link>
      </div>
      <div className='d-flex flex-column w-25'>
         <h3 className='text-warning'>Contact</h3> 
         <Link className='text-decoration-none text-white'><FaLocationDot /> 123 Street, Bangalore</Link>
         <Link className='text-decoration-none text-white'><FaPhoneAlt /> +9123456789</Link>
         <Link className='text-decoration-none text-white'><FaEnvelope /> foodie@gmail.com</Link>
         <div className='flex mt-3'>
          <Link className='border rounded text-decoration-none text-white me-2'><CiTwitter /></Link>
          <Link className='border rounded text-decoration-none text-white me-2'><FaFacebookF /></Link>
          <Link className='border rounded text-decoration-none text-white me-2'><FaYoutube />
</Link>
          <Link className='border rounded text-decoration-none text-white '><FaInstagramSquare /></Link>



         </div>
         
        
      </div>
      <div className='d-flex flex-column w-25'>
          <h3 className='text-warning'>Newsletter</h3>
          <p className='text-white'>Get the latest recipes, cooking tips, and delicious inspiration straight to your inbox.</p>
          <div className='d-flex'>
          <input type="text" placeholder='Your email' className='form-control' />
          <button className='btn btn-warning ms-3'><IoIosSend className='fs-5'/></button>
          </div>
          
         </div>

    </div>
  )
}

export default Footer