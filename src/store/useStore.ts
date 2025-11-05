import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { OnboardingSettings, Ingredient, ChatMessage, ShoppingList } from '@/types'

interface AppState {
  // Onboarding
  settings: OnboardingSettings | null
  setSettings: (settings: OnboardingSettings) => void

  // Ingredients
  ingredients: Ingredient[]
  addIngredient: (ingredient: Ingredient) => void
  removeIngredient: (id: string) => void
  updateIngredient: (id: string, updates: Partial<Ingredient>) => void
  toggleUseUpPriority: (id: string) => void

  // Chat
  chatMessages: ChatMessage[]
  addChatMessage: (message: ChatMessage) => void
  clearChat: () => void

  // Shopping
  shoppingLists: ShoppingList[]
  addShoppingList: (list: ShoppingList) => void
  updateShoppingList: (id: string, updates: Partial<ShoppingList>) => void
  deleteShoppingList: (id: string) => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // Onboarding
      settings: null,
      setSettings: (settings) => set({ settings }),

      // Ingredients
      ingredients: [],
      addIngredient: (ingredient) =>
        set((state) => ({
          ingredients: [...state.ingredients, ingredient],
        })),
      removeIngredient: (id) =>
        set((state) => ({
          ingredients: state.ingredients.filter((i) => i.id !== id),
        })),
      updateIngredient: (id, updates) =>
        set((state) => ({
          ingredients: state.ingredients.map((i) =>
            i.id === id ? { ...i, ...updates } : i
          ),
        })),
      toggleUseUpPriority: (id) =>
        set((state) => ({
          ingredients: state.ingredients.map((i) =>
            i.id === id ? { ...i, useUpPriority: !i.useUpPriority } : i
          ),
        })),

      // Chat
      chatMessages: [],
      addChatMessage: (message) =>
        set((state) => ({
          chatMessages: [...state.chatMessages, message],
        })),
      clearChat: () => set({ chatMessages: [] }),

      // Shopping
      shoppingLists: [],
      addShoppingList: (list) =>
        set((state) => ({
          shoppingLists: [...state.shoppingLists, list],
        })),
      updateShoppingList: (id, updates) =>
        set((state) => ({
          shoppingLists: state.shoppingLists.map((l) =>
            l.id === id ? { ...l, ...updates } : l
          ),
        })),
      deleteShoppingList: (id) =>
        set((state) => ({
          shoppingLists: state.shoppingLists.filter((l) => l.id !== id),
        })),
    }),
    {
      name: 'kukuru-storage',
    }
  )
)
