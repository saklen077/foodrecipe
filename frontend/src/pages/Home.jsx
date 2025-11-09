import React from 'react'
import foodRecipe from '../assets/foodRecipe.png'
import RecipeItems from '../components/RecipeItems'
export default function Home() {
  return (
    <div>
      <section className='home'>
          <div className='left'>
             <h1>Food Recipe</h1>
             <h5>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Debitis eligendi aspernatur expedita sunt suscipit doloremque quas, numquam eos similique dolores nemo quod reiciendis magnam accusantium saepe unde quo libero aperiam!
             Esse accusantium fugit,tinctio tempore officiis nesciunt provident maiores, laboriosam ea ullam ipsam modi architecto deleniti earum quia fugiat exercitationem. Architecto sint saepe officia perferendis reiciendis deleniti quam.</h5>
             <button>Share your recipe</button>
          </div>
          <div className='right'>
            <img width="320px" height="300px"src={foodRecipe}></img>
          </div>
      </section>
      <div className='bg'>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320"><path fill="#d4f6e8" fillOpacity="1" d="M0,96L30,106.7C60,117,120,139,180,160C240,181,300,203,360,208C420,213,480,203,540,192C600,181,660,171,720,154.7C780,139,840,117,900,122.7C960,128,1020,160,1080,176C1140,192,1200,192,1260,181.3C1320,171,1380,149,1410,138.7L1440,128L1440,320L1410,320C1380,320,1320,320,1260,320C1200,320,1140,320,1080,320C1020,320,960,320,900,320C840,320,780,320,720,320C660,320,600,320,540,320C480,320,420,320,360,320C300,320,240,320,180,320C120,320,60,320,30,320L0,320Z"></path></svg>
      </div>
      <div className='recipe'>
        <RecipeItems />
      </div>
    </div>
  )
}
