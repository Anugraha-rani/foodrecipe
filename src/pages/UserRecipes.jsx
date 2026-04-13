import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import Modal from "./Modal";
import Header from "../components/Header";
import { deleteRecipe } from "../redux/slices/recipeSlice";
import { Card } from "react-bootstrap";







 function UserRecipes() {
   
  const recipes = useSelector(state => state.recipeReducer);
  const [showModal, setShowModal] = useState(false);
  const dispatch =useDispatch()

  return (
   <div>
    <Header/>
    <div>
      <h1 className="text-center mt-5">User Recipes</h1>

      <button onClick={() => setShowModal(true)}>
        Add Recipe
      </button>

      <Modal
        show={showModal}
        onClose={() => setShowModal(false)}
      />

      
       <div className='row pt-5 px-5'>
  {recipes?.map(item=>(
    <div key={item?.id} className="col-md-3 mb-2">

<Card >
      <Card.Img style={{height:"250px",width:"250px"}} variant="top" src={item?.image} />
      <Card.Body className='text-center'>
        <Card.Title className='mt-3 fw-bold'>{item?.name}</Card.Title>
        <Card.Text>
          <p>Cuisine:{item?.title}</p>
          <p><span className='fw-bold '>Ingredients: </span>{item?.ingredients}</p>
          <p><span className='fw-bold'>Instructions:</span>{item?.steps}</p>
        </Card.Text>
        <button onClick={()=>dispatch(deleteRecipe(item.id))} className="btn btn-danger">Remove</button>
      </Card.Body>
    </Card>
  </div>
  ))
  }
     
    </div> 
    </div>
    </div>
    
  );
}

export default UserRecipes