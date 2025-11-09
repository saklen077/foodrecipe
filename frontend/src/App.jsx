import './App.css'
// import { createBrowserRouter, } from 'react-router-dom'
import Home from './pages/Home'
import Navbar from './components/Navbar'

const getAllRecipes = async()=>{
  let allRecipes=[]
  await axios.get('http://localhost:4000/recipe')
  .then(res=>{
    allRecipes=res.data
  })
  return allRecipes
}
function App() {
  
  return (
    <>
     <Home />
     <Navbar/>
    </>
  )
}

export default App
