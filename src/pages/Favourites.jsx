import React from 'react'
import Card from 'react-bootstrap/Card';
import { MdDelete } from "react-icons/md";
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFavourites } from '../redux/slices/favouriteSlice';
import Header from '../components/Header';



function Favourites() {
  const userFavorites=useSelector(state=>state.favouriteReducer)
  const dispatch=useDispatch()
  return (
    <>
    <Header/>
    <div className='container'>
      { userFavorites.length>0?
     
      
      
      <>
<h1 className='pt-5 text-primary text-center text-black'>Your Favorite Dishes</h1>

<div className='row pt-5'>
  {userFavorites?.map(item=>(
    <div key={item?.id} className="col-md-3 mb-2">

<Card >
      <Card.Img style={{height:"250px"}} variant="top" src={item?.image} />
      <Card.Body className='text-center'>
        <Card.Title className='mt-3 fw-bold'>{item?.name}</Card.Title>
        <Card.Text>
          <p>Cuisine:{item?.cuisine}</p>
          <p><span className='fw-bold '>Ingredients: </span>{item?.ingredients}</p>
          <p><span className='fw-bold'>Instructions:</span>{item?.instructions}</p>
        </Card.Text>
        <div className='d-flex justify-content-evenly'>
          <Link to='/order' className='btn btn-success '>Buy Our Book</Link>
          <button onClick={()=>dispatch(removeFavourites(item?.id))} className='btn fs-4'><MdDelete className='text-danger'/></button>
          

        </div>
      </Card.Body>
    </Card>
  </div>
  ))
  }
      </div>
</>
:
        <div className='text-center text-black fs-3 mt-5 fw-bolder'>Your Favourite List is Empty</div>
}

    </div>
    </>
  )
}

export default Favourites