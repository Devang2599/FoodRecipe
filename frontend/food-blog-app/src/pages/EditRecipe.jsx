import React, { useEffect, useState } from 'react'
import axios from "axios"
import { Navigate, useNavigate, useParams } from 'react-router-dom'

function EditRecipe() {

    const [recipeData, setRecipeData] = useState({})
    const navigate = useNavigate()
    const {id} = useParams()

    useEffect(()=>{
      const getData = async()=>{
        await axios.get(`http://localhost:5000/recipe/${id}`)
        .then(response=>{
            let res = response.data
            setRecipeData({
              title:res.title,
              ingredients:res.ingredients.join(","),
              instructions:res.instructions,
              time:res.time
            })
          }
        )
      }
      console.log(recipeData)
      getData()
    },[])
    
    const onHandleChange = (e)=>{
        let val = (e.target.name==='ingredients')?e.target.value.split(","): (e.target.name==='image')?e.target.files[0] : e.target.value
        setRecipeData(pre=>({...pre,[e.target.name]:val}))
    }

    const onHandleSubmit = async(e)=>{
        e.preventDefault()
        
        await axios.put(`http://localhost:5000/recipe/${id}`,recipeData,{
            headers:{
                'Content-Type':"multipart/form-data",
                'authorization':"bearer "+ localStorage.getItem("token")
            }
        })
        .then(()=>navigate("/myRecipe"))
    }
  return (
    <div className="max-w-2xl mx-auto mt-16 bg-white rounded-2xl shadow-lg border border-orange-100">
        {/* Form */}
      <form className="p-6 space-y-6" onSubmit={onHandleSubmit}>
        
        {/* Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Recipe Title
          </label>
          <input
            type="text"
            name="title"
            onChange={onHandleChange}
            value={recipeData.title}
            placeholder="Paneer Butter Masala"
            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Time */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Cooking Time
          </label>
          <input
            name='time'
            value={recipeData.time}
            type="text"
            onChange={onHandleChange}
            placeholder="30 minutes"
            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Ingredients */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Ingredients
          </label>
          <textarea
            name='ingredients'
            rows="4"
            value={recipeData.ingredients}
            onChange={onHandleChange}
            placeholder="Paneer, butter, tomato, cream, spices..."
            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <p className="mt-1 text-xs text-gray-500">
            Separate items with commas.
          </p>
        </div>

        {/* Instructions */}
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Instructions
          </label>
          <textarea
            name='instructions'
            rows="5"
            value={recipeData.instructions}
            onChange={onHandleChange}
            placeholder="Heat butter, add spices, cook paneer..."
            className="mt-2 w-full rounded-xl border border-gray-300 px-4 py-3
                       focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        {/* Image */}
        <div>
          <label className="block text-sm font-medium text-gray-700 py-3">
            Image URL
          </label>
          <input
            type="file"
            accept="image/*"
            name='image'
            onChange={onHandleChange}
            className="block w-full text-sm text-gray-600
                       file:mr-4 file:py-2 file:px-4
                       file:rounded-lg file:border-0
                       file:bg-orange-100 file:text-orange-700
                       hover:file:bg-orange-200"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full mt-4 py-3 rounded-xl bg-orange-500 text-white
                     font-semibold hover:bg-orange-600 transition shadow-md"
        >
          Add Recipe
        </button>

      </form>
    </div>
  )
}

export default EditRecipe
