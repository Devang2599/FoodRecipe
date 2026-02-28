const express = require("express")
const { getRecipes, getRecipe, addRecipe, editRecipe, deleteRecipe, upload } = require("../controller/recipe");
const { verifyToken } = require("../middleware/auth");
const router = express.Router()

router.get("/",getRecipes); // get all recipes

router.get("/:id",getRecipe) // get recipe by id
router.post("/",upload.single("image"),verifyToken,addRecipe); // add recipes

router.put("/:id",upload.single("image"),editRecipe) // Edit recipe by id
router.delete("/:id",deleteRecipe) // get recipe by id

module.exports=router