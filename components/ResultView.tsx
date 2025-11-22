import React, { useState } from 'react';
import { Recipe } from '../types';
import { extractYoutubeId, getYoutubeThumbnail } from '../utils/helpers';

interface ResultViewProps {
  recipe: Recipe;
  onReset: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ recipe, onReset }) => {
  const [checkedIngredients, setCheckedIngredients] = useState<Set<number>>(new Set());

  const toggleIngredient = (index: number) => {
    const newSet = new Set(checkedIngredients);
    if (newSet.has(index)) {
      newSet.delete(index);
    } else {
      newSet.add(index);
    }
    setCheckedIngredients(newSet);
  };

  const youtubeId = extractYoutubeId(recipe.sourceUrl);
  const heroImage = youtubeId ? getYoutubeThumbnail(youtubeId) : recipe.thumbnailUrl;

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans pb-20">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={onReset}>
          <div className="bg-orange-100 p-1.5 rounded-full">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-orange-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </div>
          <span className="font-medium text-gray-600 hover:text-gray-900">New Recipe</span>
        </div>
        
        <div className="flex space-x-4">
           <button className="text-gray-500 hover:text-orange-600 transition" title="Print Recipe">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
           </button>
           <button className="text-gray-500 hover:text-orange-600 transition" title="Share">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
           </button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto animate-fade-in p-4 md:p-8">
        
        {/* Header Section */}
        <header className="mb-12 text-center max-w-3xl mx-auto">
          <div className="flex justify-center space-x-2 mb-4">
             {recipe.tags.map(tag => (
               <span key={tag} className="px-3 py-1 bg-orange-50 text-orange-700 text-xs uppercase tracking-wider font-semibold rounded-full">
                 {tag}
               </span>
             ))}
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
            {recipe.title}
          </h1>
          <p className="text-lg text-gray-600 italic font-serif leading-relaxed">
            "{recipe.description}"
          </p>
          
          {/* Meta Data Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 border-t border-b border-gray-100 py-6">
            <div className="text-center border-r border-gray-100 last:border-0">
              <p className="text-xs text-gray-400 uppercase tracking-wide">Prep Time</p>
              <p className="font-semibold text-gray-800">{recipe.prepTime}</p>
            </div>
            <div className="text-center border-r border-gray-100 last:border-0">
              <p className="text-xs text-gray-400 uppercase tracking-wide">Cook Time</p>
              <p className="font-semibold text-gray-800">{recipe.cookTime}</p>
            </div>
            <div className="text-center border-r border-gray-100 last:border-0">
              <p className="text-xs text-gray-400 uppercase tracking-wide">Servings</p>
              <p className="font-semibold text-gray-800">{recipe.servings} ppl</p>
            </div>
             <div className="text-center">
              <p className="text-xs text-gray-400 uppercase tracking-wide">Calories</p>
              <p className="font-semibold text-gray-800">{recipe.nutrition.calories}</p>
            </div>
          </div>
        </header>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Ingredients & Video */}
          <div className="lg:col-span-5 space-y-10">
            
            {/* Image/Video Card */}
            <div className="rounded-2xl overflow-hidden shadow-2xl relative group aspect-video">
              <img 
                src={heroImage} 
                alt={recipe.title} 
                className="w-full h-full object-cover transition transform duration-700 group-hover:scale-105"
              />
              {youtubeId && (
                 <a 
                  href={recipe.sourceUrl} 
                  target="_blank" 
                  rel="noreferrer"
                  className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/40 transition"
                 >
                   <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center pl-1 hover:scale-110 transition transform duration-200">
                     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                      </svg>
                   </div>
                 </a>
              )}
            </div>

            {/* Ingredients Card */}
            <div className="bg-chef-50 p-8 rounded-2xl border border-chef-200">
              <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 flex items-center">
                Ingredients
                <span className="ml-3 text-sm font-sans font-normal text-gray-500 bg-white px-2 py-1 rounded-md border border-gray-200">
                  {recipe.ingredients.length} items
                </span>
              </h3>
              <ul className="space-y-4">
                {recipe.ingredients.map((ing, idx) => (
                  <li 
                    key={idx} 
                    className={`flex items-start p-2 rounded-lg transition cursor-pointer ${checkedIngredients.has(idx) ? 'opacity-50 bg-gray-100' : 'hover:bg-white'}`}
                    onClick={() => toggleIngredient(idx)}
                  >
                    <div className={`mt-1 w-5 h-5 border-2 rounded flex items-center justify-center mr-4 flex-shrink-0 transition ${checkedIngredients.has(idx) ? 'bg-orange-500 border-orange-500' : 'border-gray-300 bg-white'}`}>
                      {checkedIngredients.has(idx) && (
                         <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                      )}
                    </div>
                    <div className={checkedIngredients.has(idx) ? 'line-through text-gray-400' : ''}>
                      <span className="font-bold text-gray-800">{ing.amount}</span> <span className="text-gray-700">{ing.item}</span>
                      {ing.notes && <p className="text-sm text-gray-500 mt-0.5 italic">{ing.notes}</p>}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Nutrition Small Card */}
            <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
               <h4 className="font-serif font-bold text-gray-800 mb-4">Nutrition per serving</h4>
               <div className="grid grid-cols-4 gap-2 text-center text-sm">
                 <div className="bg-green-50 p-2 rounded">
                   <span className="block font-bold text-green-700">{recipe.nutrition.calories}</span>
                   <span className="text-green-600 text-xs">Cals</span>
                 </div>
                  <div className="bg-blue-50 p-2 rounded">
                   <span className="block font-bold text-blue-700">{recipe.nutrition.protein}</span>
                   <span className="text-blue-600 text-xs">Prot</span>
                 </div>
                  <div className="bg-yellow-50 p-2 rounded">
                   <span className="block font-bold text-yellow-700">{recipe.nutrition.carbs}</span>
                   <span className="text-yellow-600 text-xs">Carbs</span>
                 </div>
                  <div className="bg-red-50 p-2 rounded">
                   <span className="block font-bold text-red-700">{recipe.nutrition.fat}</span>
                   <span className="text-red-600 text-xs">Fat</span>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column: Instructions */}
          <div className="lg:col-span-7">
            <h3 className="text-3xl font-serif font-bold text-gray-900 mb-8 border-b border-gray-200 pb-4">Instructions</h3>
            <div className="space-y-10">
              {recipe.instructions.map((step, idx) => (
                <div key={idx} className="flex group">
                  <div className="mr-6 flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full bg-orange-100 text-orange-600 font-bold flex items-center justify-center text-lg border border-orange-200 group-hover:bg-orange-600 group-hover:text-white transition duration-300">
                      {step.order}
                    </div>
                    {idx !== recipe.instructions.length - 1 && (
                      <div className="w-0.5 h-full bg-gray-100 my-2 group-hover:bg-orange-50 transition duration-300"></div>
                    )}
                  </div>
                  <div className="pb-6 pt-1">
                    <p className="text-gray-800 text-lg leading-relaxed">{step.text}</p>
                    {step.duration && (
                      <div className="mt-3 inline-flex items-center text-sm text-gray-500 bg-gray-50 px-2 py-1 rounded">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                        {step.duration}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom CTA */}
            <div className="mt-12 p-8 bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl text-white text-center">
              <h4 className="font-serif text-2xl mb-2">Bon Appétit!</h4>
              <p className="text-gray-300 mb-6">Did you enjoy making this?</p>
              <button className="bg-white text-gray-900 px-6 py-2 rounded-full font-bold hover:bg-orange-100 transition">
                Save to Favorites
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default ResultView;