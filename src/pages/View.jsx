import React, { useEffect, useState } from 'react'
import Card from 'react-bootstrap/Card';

import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FaHeart } from "react-icons/fa";
import { addToFavourites } from '../redux/slices/favouriteSlice';
import Swal from 'sweetalert2';
import Header from '../components/Header';








function View() {
    const {id}= useParams()
    const dispatch = useDispatch()
    
  
    const userFavourites = useSelector(state=>state.favouriteReducer)

  console.log(id)
  const {allItems} = useSelector(state=>state.itemReducer)
  const [product,setProduct] = useState({})
  console.log(product);

  useEffect(()=>{
setProduct(allItems?.find(item=>item?.id==id))

  },[])
  const handleFavourites=()=>{
    
    const existingProduct = userFavourites.find(item=>item.id==product?.id)
    if(existingProduct){
        Swal.fire({
      title:"Sorry!!!",
      text:"Product already in your wishlist",
      icon:"error",
      confirmButtonText:"Ok"

        })
    }else{
      dispatch( addToFavourites(product))
    }
  }
  return (
    <>
    <Header/>
    <div className='container-fluid'>
        <div className='row'>
<div className="col-md-6">
    <Card 
          style={{ width: '25rem', cursor: 'pointer' }} 
          className="shadow m-5 p-3">
            <h1>{product?.name}</h1>
          <Card.Img height={'250px'} width={'250px'} variant="top" src={product?.image} />
          <Card.Body>
            
            <Card.Text>
         <p>Cuisine: {product?.cuisine}</p> 
          <Link className='btn btn-success' onClick={handleFavourites}>Add to Favourites <FaHeart  className='text-danger fs-5 ms-1'/></Link>
        </Card.Text>
          </Card.Body>
        </Card>
</div>
<div className="col-md-6 mt-5">
<p><span className='fw-bolder'>Ingredients: </span>{product?.ingredients}</p>
<p><span className='fw-bolder'>How To Cook: </span>{product?.instructions}</p>
<p><span className='fw-bolder'>Average Time to Cook :</span>{product?.prepTimeMinutes} minutes</p>
<p><span className='fw-bolder'>Good for: </span>{product?.servings} people</p>
<p><span className='fw-bolder'>Calories Per Serving: </span>{product?.caloriesPerServing}</p>
<p><span className='fw-bolder'>Rating: </span>{product?.rating}</p>
<p><span className='fw-bolder'>Review Count: </span>{product?.reviewCount}</p>
<p>If you want to order our book</p>
<Link to='/order' className='btn btn-success'>Order Book </Link>

</div>
        </div>

    </div>
    </>
  )
}

export default View