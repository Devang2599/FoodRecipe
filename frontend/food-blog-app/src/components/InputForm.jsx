import React from 'react'
import axios from "axios"
import { useState } from 'react'

function InputForm({setIsOpen}) {

    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")
    const [isSignUp,setisSignUp] = useState(false)
    const [error,setError] = useState("")  
    
    const handleOnSubmit=async(e)=>{
         e.preventDefault()

         let endpoint = (isSignUp)? "signUp":"login"

         await axios.post(`http://localhost:5000/${endpoint}`,{email,password})
         .then((res)=>{
          localStorage.setItem("token",res.data.token)
          localStorage.setItem("user",JSON.stringify(res.data.user))

          setIsOpen()
         })
         .catch(data=>{
          setError(data.response?.data?.error)
        })

    }

  return (
    <div class="bg-gray-50">
      <div class="flex flex-col justify-center py-4 px-4">
            <form class="mt-4 px-8 space-y-2" onSubmit={handleOnSubmit}>
              <div>
                <label class="text-slate-900 text-sm font-medium mb-2 block">Email</label>
                <div class="relative flex items-center">
                  <input name="email" onChange={(e)=>setEmail(e.target.value)} type="text" required class="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600" placeholder="Enter user name" />
                
                </div>
              </div>
              <div>
                <label class="text-slate-900 text-sm font-medium mb-2 block">Password</label>
                <div class="relative flex items-center">
                  <input name="password" onChange={(e)=>setPassword(e.target.value)} type="password" required class="w-full text-slate-900 text-sm border border-slate-300 px-4 py-3 pr-8 rounded-md outline-blue-600" placeholder="Enter password" />
                </div>
              </div>

              <div class="!mt-12">
                <button type="submit" class="w-full py-2 px-4 text-[15px] font-medium tracking-wide rounded-md text-white bg-orange-500 hover:bg-orange-600 focus:outline-none cursor-pointer">
                  {(isSignUp)?"Sign Up":"Log in"}
                </button>
              </div>
              {(error!="") && <p class="text-sm !mt-6 text-center text-red-600 font-bold"> {error}</p>}
              <p class="text-slate-900 text-sm !mt-6 text-center">{(isSignUp)?"":"Don't have an account?"} 
                <a class="text-blue-600 hover:underline ml-1 whitespace-nowrap font-semibold" onClick={()=>setisSignUp(pre=>!pre)}>{(isSignUp)?"Already have an Accoount":"Register here"}</a></p>
            </form>
      </div>
    </div>
  )
}

export default InputForm
