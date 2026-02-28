const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

const userSignUp = async(req,res) =>{
    const {email,password} = req.body
    if(!email || !password){
        return res.status(400).json({message:"Email and Password Required!!"})
    }

    let user = await User.findOne({email})
    if(user){
        return res.status(400).json({error:"Email Already Exist!!"})
    }

    //const hashPwd = bcrypt.hash(password,10)
    
    const newUser = await User.create({
        email,password
    }) 

    let token = jwt.sign({email,id:newUser._id},process.env.SECRET_KEY)

    return res.status(200).json({token,user:newUser})
}

const userLogin = async(req,res) =>{
    const {email,password} = req.body
    if(!email || !password){
        return res.status(400).json({error:"Email and Password Required!!"})
    }

    let user = await User.findOne({email})
    if(user && ( user.password == password)){
        let token = jwt.sign({email,id:user._id},process.env.SECRET_KEY)
        return res.status(200).json({token,user})
    }
    else{
        return res.status(400).json({error:"Invalid Credentials!!"})
    }
}

const getUser = async(req,res) =>{
    const user = await User.findById(req.params.id)
    res.json({email:user.email})
}

module.exports = {userSignUp,userLogin,getUser}