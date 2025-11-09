import { createContext, useContext } from "react";
import axios from "axios";

// 1️⃣ Create Context
const RecipeContext = createContext();

// 2️⃣ Create Provider component
export const RecipeProvider = ({ children }) => {

  const getAllRecipes = async () => {
    try {
      const res = await axios.get("http://localhost:4000/recipe");
      console.log(res)
      return res.data; // return directly
    } catch (err) {
      console.error("Error fetching recipes:", err);
      return [];
    }
  };

  // 3️⃣ Context value
  const value = {
    getAllRecipes,
  };

  // 4️⃣ Provide value to children
  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};

// 5️⃣ Custom hook (easy import)
export const useRecipe = () => useContext(RecipeContext);
