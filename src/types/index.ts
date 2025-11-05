// Onboarding Settings (F-01)
export interface OnboardingSettings {
  seasonings: string[]
  cookingTime: number // in minutes
  servings: number
  dishes: number
  ngIngredients: string[]
}

// Ingredient (F-02)
export interface Ingredient {
  id: string
  name: string
  category: 'vegetables' | 'meat-fish' | 'dairy' | 'grains' | 'condiments' | 'other'
  imageUrl?: string
  useUpPriority: boolean // 使い切りフラグ
  addedDate: Date
}

// Meal Suggestion (F-03)
export interface Recipe {
  id: string
  name: string
  type: 'main' | 'side'
  imageUrl?: string
  ingredients: string[]
  instructions: string[]
  cookingTime: number
}

export interface MealPattern {
  id: string
  name: string
  mainDish: Recipe
  sideDishes: Recipe[]
  imageUrl?: string
}

export interface ChatMessage {
  id: string
  sender: 'user' | 'kukuru'
  content: string
  timestamp: Date
  mealPatterns?: MealPattern[]
}

// Shopping List (F-04)
export interface ShoppingCategory {
  category: string
  items: string[]
  quantity: string
  usage: string
  priority?: string
}

export interface ShoppingList {
  id: string
  days: number
  categories: ShoppingCategory[]
  essentials: string[]
  createdDate: Date
}

// Request types for Chat
export type RequestType = 'use-ingredient' | 'want-to-eat' | 'suggest-random'
