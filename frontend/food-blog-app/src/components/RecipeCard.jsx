import { Clock, Heart, Pencil, Trash2 } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

function RecipeCard({ recipe, onDelete, favRecipe, favItems, isFav}) {
  
  let path  = window.location.pathname==="/myRecipe" ? true: false
  let fav = favItems.some(res=>res._id===recipe._id)


  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden">
      
      {/* Image */}
      <img
        src={`http://localhost:5000/images/${recipe.coverImage}`}
        alt={recipe.title}
        className="h-48 w-full object-cover"
      />

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {recipe.title}
        </h3>

        <div className="mt-4 flex items-center justify-between text-gray-600 text-sm">
          
          {/* Time */}
          <div className="flex items-center gap-1">
            <Clock size={16} />
            <span>{recipe.time}</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            
            {(!path)? <div className="flex items-center gap-1">
              <FaHeart style={{color:(fav)? "red":""}} onClick={()=>favRecipe(recipe)}size={16} />
            </div> :
            <div className="flex items-center gap-5">
              <Link to= {`/editRecipe/${recipe._id}`}><Pencil className="text-blue-500 hover:text-blue-600 transition" size={16} /></Link>
              <Trash2 onClick={()=>onDelete(recipe._id)} className="text-red-500 hover:text-red-600 transition"  size={16} />
            </div>
            }

          </div>

        </div>
      </div>
    </div>
  );
}

export default RecipeCard
