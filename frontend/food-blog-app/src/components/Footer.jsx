import { Heart } from "lucide-react";

function Footer() {
  return (
        
        <footer className="bg-white border-t border-orange-100 mt-20">
             {/* Bottom Accent Strip */}
      <div className="h-1 bg-gradient-to-r from-orange-400 via-orange-500 to-orange-400" />
      <div className="max-w-7xl mx-auto px-6 py-14">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500 flex items-center justify-center text-white font-extrabold">
                F
              </div>
              <span className="text-xl font-extrabold text-gray-900">
                Food<span className="text-orange-500">Recipe</span>
              </span>
            </div>

            <p className="mt-4 text-sm text-gray-600 max-w-xs">
              Simple, healthy, and delicious recipes crafted for everyday cooking.
              No fluff. Just good food.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              Explore
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li className="hover:text-orange-500 cursor-pointer">Home</li>
              <li className="hover:text-orange-500 cursor-pointer">My Recipes</li>
              <li className="hover:text-orange-500 cursor-pointer">Favorites</li>
              <li className="hover:text-orange-500 cursor-pointer">Login</li>
            </ul>
          </div>

          {/* Note */}
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">
              About
            </h4>
            <p className="text-sm text-gray-600 max-w-sm">
              Built with ❤️ using modern web technologies. Designed to stay simple,
              fast, and focused on what matters — cooking.
            </p>
          </div>

        </div>

        {/* Bottom */}
        <div className="mt-12 pt-6 border-t border-orange-100 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <span>© {new Date().getFullYear()} FoodRecipe. All rights reserved.</span>
          <span className="flex items-center gap-1 mt-2 md:mt-0">
            Made with <Heart size={14} className="text-orange-500" /> for food lovers
          </span>
        </div>

      </div>
    </footer>
  )
}

export default Footer
