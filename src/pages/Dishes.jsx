import React, { useEffect } from 'react'
import Card from 'react-bootstrap/Card';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllItems } from '../redux/slices/itemSlice';
import Header from '../components/Header';



function Dishes() {
  const navigate = useNavigate();
  const {loading,allItems,error} = useSelector(state=>state.itemReducer)
  console.log(allItems)
const dispatch= useDispatch()
  const handleClick = (id) => {
  navigate(`/view/${id}`);
};
  useEffect(()=>{
    dispatch(getAllItems())
  },[])
  return (
    <>
    <Header insideItems/>
    <div className='container-fluid'>
      { loading ?
      <div className='fw-bolder text-center'>Loading....</div>:
    <div className='row pt-5'>
      {allItems?.map(item=>(
      <div key={item?.id} className="col-md-3 mb-2">
    <Card 
      style={{ width: '18rem', cursor: 'pointer' }} 
      onClick={()=>handleClick(item?.id)}
      className="shadow "
    >
      <Card.Img style={{height:"250px"}} variant="top" src={item?.image} />
      <Card.Body>
        <Card.Title>{item?.name}</Card.Title>
        
      </Card.Body>
    </Card>
    </div>
    ))
}
    </div>
}
    </div>
    </>

  );
}

export default Dishes
