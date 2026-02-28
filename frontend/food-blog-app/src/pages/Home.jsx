import { useNavigate } from 'react-router-dom'
import RecipeItems from '../components/RecipeItems'
import Modal from '../components/Modal'
import InputForm from '../components/InputForm'
import { useState } from 'react'

function Home() {
  
  const [isOpen, setIsOpen] = useState(false)
  const navigate = useNavigate()
  const addRecipe= ()=>{
    let token = localStorage.getItem("token")

    if(token){
      navigate("/addRecipe")
    }
    else{
      setIsOpen(true)
    }
  } 

  return (
    <>
          <div className="relative bg-gradient-to-b from-orange-50 to-white overflow-hidden">
        
        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight">
                Food Recipes
              </h1>

              <p className="mt-6 text-lg text-gray-600 max-w-md">
                Discover simple, delicious, and healthy recipes you can cook at home
                without stress or fancy ingredients.This is the Enddd!! 
              </p>

              <button onClick={addRecipe} className="mt-8 px-8 py-3 bg-orange-500 text-white font-semibold rounded-xl shadow-lg hover:bg-orange-600 transition">
                Add Your Recipes
              </button>
            </div>
  
            {/* Right Image */}
            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
                alt="Food"
                className="w-full max-w-md rounded-2xl shadow-2xl object-cover m-4"
              />
            </div>

          </div>
        </div>
      </div>
      {isOpen && <Modal onClose={()=>{setIsOpen(false)}}><InputForm setIsOpen={()=>setIsOpen(false)}/></Modal>}
      <RecipeItems/>
    </>
  )
}

export default Home
