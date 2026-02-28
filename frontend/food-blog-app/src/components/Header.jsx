import React, { useEffect } from 'react'
import { useState } from 'react'
import Modal from './Modal'
import InputForm from './InputForm'
import { NavLink, useNavigate } from 'react-router-dom'

function Header() {
  let user = JSON.parse(localStorage.getItem("user"))
  const linkClass = ({ isActive }) =>
    `relative font-medium transition
     ${isActive ? "text-orange-500" : "text-gray-700 hover:text-orange-500"}
     after:absolute after:-bottom-1 after:left-0 after:h-[2px]  after:bg-orange-500
     after:transition-all after:duration-100
     ${isActive ? "after:w-full" : "after:w-0 hover:after:w-full"}`;

  const [isOpen, setIsOpen] = useState(false)
  let token = localStorage.getItem("token")
  const navigate = useNavigate()

  const [isLogin,setIsLogin] = useState(token?true:false)

  useEffect(()=>{
    setIsLogin(token?true:false)
  },[token])

  const checkLogin = ()=>{
      if(token){
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        setIsLogin(false)
        navigate("/")
      }
      else{
        setIsOpen(true)
      }
  }
  return (
        <div>
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center text-white font-extrabold">
            F
          </div>
          <span className="text-2xl font-extrabold text-gray-900">
            Food<span className="text-orange-500">Recipe</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-18 px-2 py-1 list-none">
          <li onClick={()=>setIsOpen(false)}><NavLink to="/" className={linkClass} >
            Home
          </NavLink></li> 
          <li onClick={()=> !isLogin && setIsOpen(true)} ><NavLink className={linkClass} to={(!isLogin)?"/":"/myRecipe"} >
            My Recipes
          </NavLink> </li>
          <li onClick={()=> !isLogin && setIsOpen(true)}><NavLink className={linkClass} to={(!isLogin)?"/":"/favRecipe"} >
            Fav Recipes
          </NavLink></li>
        </nav>

        {/* Login Button */}
          <button
            onClick={checkLogin}
           className="px-6 py-2 rounded-lg border-2 border-orange-500 text-orange-500 font-semibold hover:bg-orange-500 hover:text-white transition">
            {(isLogin)?"Logout":"Login"}{user?.email?`${user?.email}`:""}
          </button>

      </div>

      {/* Bottom Accent Strip */}
      <div className="h-1 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400" />
    </header>
      {isOpen && <Modal onClose={()=>{setIsOpen(false)}}><InputForm setIsOpen={()=>setIsOpen(false)}/></Modal>}
    </div>
  )
}

export default Header
