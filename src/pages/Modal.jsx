import { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../redux/slices/recipeSlice";

export default function Modal({ show, onClose }) {
  const dispatch = useDispatch();

  const [form, setForm] = useState({
    title: "",
    ingredients: "",
    steps: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addRecipe(form));

    onClose(); 

    setForm({ title: "", ingredients: "", steps: "" });
  };

  if (!show) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2 className="text-center">Add Recipe</h2>
<div >

        <form className="d-flex flex-column p-5" onSubmit={handleSubmit}>
          <input
            placeholder="Title" className="mb-3"
            value={form.title}
            onChange={(e) =>
              setForm({ ...form, title: e.target.value })
            }
          />
          <input
      placeholder="Image URL"
      className="mb-3"
      value={form.image}
      onChange={(e) =>
        setForm({ ...form, image: e.target.value })
      }
    />

          <textarea
            placeholder="Ingredients" className="mb-3"
            value={form.ingredients}
            onChange={(e) =>
              setForm({ ...form, ingredients: e.target.value })
            }
          />

          <textarea
            placeholder="Steps" className="mb-3"
            value={form.steps}
            onChange={(e) =>
              setForm({ ...form, steps: e.target.value })
            }
          />

          <button className="btn btn-success mb-4" type="submit">Save</button>
          <button className="btn btn-danger" type="button" onClick={onClose}>
            Cancel
          </button>
        </form>
        </div>
      </div>
    </div>
  );
}