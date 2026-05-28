import { useState } from 'react';
import { Plus, Search, Trash2, Calculator, ChevronDown, Download } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

interface RecipeIngredient {
  item: string;
  quantity: number;
  unit: string;
  rate: number;
  amount: number;
}

interface Recipe {
  id: number;
  name: string;
  category: string;
  servings: number;
  ingredients: RecipeIngredient[];
  totalCost: number;
  costPerServing: number;
  createdOn: string;
}

const initialRecipes: Recipe[] = [
  {
    id: 1,
    name: 'Vegetable Biryani',
    category: 'Main Course',
    servings: 50,
    ingredients: [
      { item: 'Rice', quantity: 10, unit: 'kg', rate: 45, amount: 450 },
      { item: 'Vegetables', quantity: 5, unit: 'kg', rate: 60, amount: 300 },
      { item: 'Spices', quantity: 0.5, unit: 'kg', rate: 500, amount: 250 },
      { item: 'Oil', quantity: 2, unit: 'liter', rate: 120, amount: 240 },
      { item: 'Onions', quantity: 3, unit: 'kg', rate: 30, amount: 90 },
    ],
    totalCost: 1330,
    costPerServing: 26.6,
    createdOn: '2024-01-15'
  },
  {
    id: 2,
    name: 'Dal Tadka',
    category: 'Side Dish',
    servings: 50,
    ingredients: [
      { item: 'Toor Dal', quantity: 5, unit: 'kg', rate: 80, amount: 400 },
      { item: 'Onions', quantity: 2, unit: 'kg', rate: 30, amount: 60 },
      { item: 'Tomatoes', quantity: 2, unit: 'kg', rate: 40, amount: 80 },
      { item: 'Oil', quantity: 1, unit: 'liter', rate: 120, amount: 120 },
      { item: 'Spices', quantity: 0.2, unit: 'kg', rate: 500, amount: 100 },
    ],
    totalCost: 760,
    costPerServing: 15.2,
    createdOn: '2024-01-16'
  },
  {
    id: 3,
    name: 'Chapati',
    category: 'Bread',
    servings: 100,
    ingredients: [
      { item: 'Wheat Flour', quantity: 10, unit: 'kg', rate: 35, amount: 350 },
      { item: 'Oil', quantity: 0.5, unit: 'liter', rate: 120, amount: 60 },
      { item: 'Salt', quantity: 0.1, unit: 'kg', rate: 20, amount: 2 },
    ],
    totalCost: 412,
    costPerServing: 4.12,
    createdOn: '2024-01-17'
  },
  {
    id: 4,
    name: 'Sambar',
    category: 'Side Dish',
    servings: 50,
    ingredients: [
      { item: 'Toor Dal', quantity: 4, unit: 'kg', rate: 80, amount: 320 },
      { item: 'Vegetables', quantity: 6, unit: 'kg', rate: 50, amount: 300 },
      { item: 'Sambar Powder', quantity: 0.3, unit: 'kg', rate: 400, amount: 120 },
      { item: 'Tamarind', quantity: 0.2, unit: 'kg', rate: 200, amount: 40 },
      { item: 'Oil', quantity: 0.5, unit: 'liter', rate: 120, amount: 60 },
    ],
    totalCost: 840,
    costPerServing: 16.8,
    createdOn: '2024-01-18'
  },
];

const categories = ['All', 'Main Course', 'Side Dish', 'Bread', 'Snacks', 'Dessert', 'Beverages'];

export function RecipeCosting() {
  const [recipes, setRecipes] = useState<Recipe[]>(initialRecipes);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const filteredRecipes = recipes.filter(recipe => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'All' || recipe.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this recipe?')) {
      setRecipes(recipes.filter(r => r.id !== id));
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Recipe Costing</h1>
          <p className="text-slate-500 mt-1">Calculate and manage recipe costs per serving</p>
        </div>
        <Button 
          onClick={() => setShowModal(true)}
          className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white shadow-lg shadow-blue-500/25"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Recipe
        </Button>
      </div>

      {/* Filters */}
      <Card className="bg-white border border-slate-200 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search recipes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex gap-2">
              <div className="relative">
                <select
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                  className="pl-4 pr-8 py-2.5 bg-slate-50 border border-slate-200 rounded-xl appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
              <Button variant="outline" className="gap-2">
                <Download className="w-4 h-4" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recipe Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredRecipes.map((recipe) => (
          <Card key={recipe.id} className="bg-white border border-slate-200 shadow-sm hover:shadow-lg transition-all">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-lg font-semibold text-slate-800">{recipe.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="px-2.5 py-1 bg-blue-100 text-blue-600 rounded-lg text-xs font-medium">
                      {recipe.category}
                    </span>
                    <span className="text-xs text-slate-500">{recipe.servings} servings</span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={() => setSelectedRecipe(recipe)}
                    className="p-2 hover:bg-slate-100 rounded-lg"
                  >
                    <Calculator className="w-4 h-4 text-slate-500" />
                  </button>
                  <button 
                    onClick={() => handleDelete(recipe.id)}
                    className="p-2 hover:bg-red-50 rounded-lg"
                  >
                    <Trash2 className="w-4 h-4 text-red-500" />
                  </button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="text-xs font-medium text-slate-500 uppercase tracking-wide">Ingredients</div>
                <div className="grid grid-cols-2 gap-2">
                  {recipe.ingredients.slice(0, 4).map((ing, idx) => (
                    <div key={idx} className="flex justify-between items-center p-2 bg-slate-50 rounded-lg">
                      <span className="text-sm text-slate-700">{ing.item}</span>
                      <span className="text-xs text-slate-500">{ing.quantity} {ing.unit}</span>
                    </div>
                  ))}
                  {recipe.ingredients.length > 4 && (
                    <div className="col-span-2 text-center text-xs text-slate-500 py-1">
                      +{recipe.ingredients.length - 4} more ingredients
                    </div>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-slate-100">
                <div className="text-center p-3 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl">
                  <p className="text-xs text-slate-500">Total Cost</p>
                  <p className="text-xl font-bold text-emerald-600">₹{recipe.totalCost}</p>
                </div>
                <div className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl">
                  <p className="text-xs text-slate-500">Per Serving</p>
                  <p className="text-xl font-bold text-blue-600">₹{recipe.costPerServing.toFixed(2)}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-white w-full max-w-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader className="border-b border-slate-100">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-semibold text-slate-800">{selectedRecipe.name}</CardTitle>
                <button 
                  onClick={() => setSelectedRecipe(null)}
                  className="p-2 hover:bg-slate-100 rounded-lg"
                >
                  <span className="text-slate-500 text-xl">&times;</span>
                </button>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Ingredient</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Quantity</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Unit</th>
                        <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Rate</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {selectedRecipe.ingredients.map((ing, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 text-sm text-slate-700">{ing.item}</td>
                          <td className="px-4 py-3 text-sm text-slate-700 text-center">{ing.quantity}</td>
                          <td className="px-4 py-3 text-sm text-slate-700 text-center">{ing.unit}</td>
                          <td className="px-4 py-3 text-sm text-slate-700 text-center">₹{ing.rate}</td>
                          <td className="px-4 py-3 text-sm font-medium text-slate-800 text-right">₹{ing.amount}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-slate-50">
                      <tr>
                        <td colSpan={4} className="px-4 py-3 text-sm font-semibold text-slate-700">Total Cost</td>
                        <td className="px-4 py-3 text-sm font-bold text-slate-800 text-right">₹{selectedRecipe.totalCost}</td>
                      </tr>
                      <tr>
                        <td colSpan={4} className="px-4 py-3 text-sm font-semibold text-slate-700">Cost per Serving ({selectedRecipe.servings} servings)</td>
                        <td className="px-4 py-3 text-sm font-bold text-blue-600 text-right">₹{selectedRecipe.costPerServing.toFixed(2)}</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Add Recipe Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="bg-white w-full max-w-lg shadow-2xl">
            <CardHeader className="border-b border-slate-100">
              <CardTitle className="text-xl font-semibold text-slate-800">Add New Recipe</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-slate-500 text-center py-8">Recipe creation form would go here with ingredient inputs...</p>
              <div className="flex justify-end gap-3">
                <Button variant="outline" onClick={() => setShowModal(false)}>Cancel</Button>
                <Button className="bg-gradient-to-r from-blue-500 to-indigo-500" onClick={() => setShowModal(false)}>Save Recipe</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}