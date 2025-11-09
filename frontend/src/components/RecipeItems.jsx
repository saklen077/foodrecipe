import { useEffect, useState } from "react";
import { useRecipe } from "../context/RecipeContext";
import foodImg from '../assets/foodRecipe.png'
import { BsStopwatchFill } from "react-icons/bs";
import { FaHeart } from "react-icons/fa";
export default function RecipeList() {
  const { getAllRecipes } = useRecipe();  // access context function
  const [recipes, setRecipes] = useState([]);
  useEffect(() => {
    const fetchRecipes = async () => {
      const res = await getAllRecipes();
      setRecipes(res);
      console.log(res)
    };
    fetchRecipes();
  }, []);

  return (
    <div className="card-container">
    
        {recipes.map((item,index) => (
          <div key={index} className="card">
            <img src={foodImg} width="120px" height="100px"></img>
            <div className="card-body">
              <div className="title">{item.title}</div>
              <div className="icons">
                <div className="timer"><BsStopwatchFill />30 min</div>
                <FaHeart />
              </div>
            </div>
          </div>
        ))}
      
    </div>
  );
}
