import {Route, RouterProvider, createBrowserRouter, createRoutesFromElements} from 'react-router-dom'
import Layout from './Layout'
import Home from './pages/Home'
import axios from 'axios'
import AddFoodRecipe from './pages/AddFoodRecipe'
import EditRecipe from './pages/EditRecipe'
import { use } from 'react'

const getAllRecipes = async()=>{
  let allRecipes = []
  await axios.get('http://localhost:5000/recipe/').then(res => {
    allRecipes = res.data
  })
  return allRecipes
}

const getMyRecipe = async()=>{
  let user = JSON.parse(localStorage.getItem("user"))
  let allRecipes = []
  await axios.get('http://localhost:5000/recipe/').then(res => {
    allRecipes = res.data
  })
  const myRecipes = allRecipes.filter(item=> item.createdBy===user._id)
  return myRecipes
}
const getFavRecipes = async()=>{
  return JSON.parse(localStorage.getItem("fav"))
}

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<Layout/>}>
      <Route loader={getAllRecipes} path='' element={<Home/>}/>
      <Route loader={getMyRecipe} path="myRecipe" element={<Home/>}/>
      <Route loader={getFavRecipes} path="favRecipe" element={<Home/>}/>
      <Route path="addRecipe" element={<AddFoodRecipe/>}/>
      <Route path="editRecipe/:id" element={<EditRecipe/>}/>
    </Route>
  )
)

function App() {
  return (
    <>
      <RouterProvider router = {router} ></RouterProvider>
    </>
  )
}

export default App
