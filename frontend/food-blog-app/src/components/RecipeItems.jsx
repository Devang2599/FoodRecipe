import React, { useEffect, useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import RecipeCard from './RecipeCard'
import axios from 'axios'

function RecipeItems() {
    const recipes = useLoaderData()
    const [allRecipes,setAllRecipes] = useState()
    let favItems = JSON.parse(localStorage.getItem("fav")) ?? []
    const [isFav,setIsFav] = useState(false)

    const favRecipe = (item)=>{
        let filterItem = favItems.filter(recipe=>recipe._id!==item._id)
        favItems = favItems.filter(recipe=>recipe._id===item._id).length===0 ? [...favItems,item] : filterItem
        localStorage.setItem("fav",JSON.stringify(favItems))
        setIsFav(pre => !pre)
    }

    useEffect(()=>{
      setAllRecipes(recipes)
    },[recipes])

    const onDelete = async(id)=>{

        await axios.delete(`http://localhost:5000/recipe/${id}`)
        .then((res)=>{console.log(res)})
        setAllRecipes(recipes=>recipes.filter(recipe=> recipe._id!=id))
        let filterItem = favItems.filter(recipe=>recipe._id!==id)
        localStorage.setItem("fav",JSON.stringify(filterItem))
    }

    
  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {allRecipes?.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} onDelete ={onDelete} favRecipe={favRecipe} favItems={favItems} isFav={isFav}/>
        ))}
      </div>
    </div>
  )
}

export default RecipeItems
