'use client'

import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Camera, Mic, Plus, Star, Trash2 } from 'lucide-react'
import type { Ingredient } from '@/types'

const INGREDIENT_CATEGORIES = [
  { id: 'vegetables', name: '野菜', icon: '🥬' },
  { id: 'meat-fish', name: '肉・魚', icon: '🍖' },
  { id: 'dairy', name: '乳製品', icon: '🥛' },
  { id: 'grains', name: '穀物', icon: '🌾' },
  { id: 'condiments', name: '調味料', icon: '🧂' },
  { id: 'other', name: 'その他', icon: '📦' },
]

const SAMPLE_INGREDIENTS = {
  vegetables: ['にんじん', 'じゃがいも', '玉ねぎ', 'キャベツ', '白菜', '小松菜', '大根'],
  'meat-fish': ['鶏もも肉', '豚バラ肉', '牛肉', 'サーモン', 'さば', 'えび'],
  dairy: ['牛乳', 'ヨーグルト', 'チーズ', 'バター', '卵'],
  grains: ['米', 'パン', 'パスタ', 'うどん', 'そば'],
  condiments: ['醤油', '味噌', '砂糖', '塩', '酢'],
  other: ['豆腐', '納豆', '海苔', 'わかめ'],
}

export default function IngredientsPage() {
  const ingredients = useStore((state) => state.ingredients)
  const addIngredient = useStore((state) => state.addIngredient)
  const removeIngredient = useStore((state) => state.removeIngredient)
  const toggleUseUpPriority = useStore((state) => state.toggleUseUpPriority)

  const [showAddModal, setShowAddModal] = useState(false)
  const [addMethod, setAddMethod] = useState<'camera' | 'voice' | 'manual' | null>(null)
  const [selectedCategory, setSelectedCategory] = useState<string>('vegetables')
  const [searchQuery, setSearchQuery] = useState('')

  const handleAddIngredient = (name: string, category: any) => {
    const newIngredient: Ingredient = {
      id: Date.now().toString(),
      name,
      category,
      useUpPriority: false,
      addedDate: new Date(),
    }
    addIngredient(newIngredient)
  }

  const filteredSampleIngredients = searchQuery
    ? SAMPLE_INGREDIENTS[selectedCategory as keyof typeof SAMPLE_INGREDIENTS].filter((ing) =>
        ing.includes(searchQuery)
      )
    : SAMPLE_INGREDIENTS[selectedCategory as keyof typeof SAMPLE_INGREDIENTS]

  return (
    <div className="min-h-screen bg-primary-light-pink p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-primary-pink mb-6">食材管理</h1>

        {/* Add Ingredient Button */}
        <Button
          onClick={() => setShowAddModal(true)}
          className="w-full mb-6"
        >
          <Plus className="w-5 h-5 mr-2" />
          食材を追加
        </Button>

        {/* Ingredient List */}
        {ingredients.length === 0 ? (
          <Card className="text-center py-8">
            <p className="text-neutral-dark-gray">
              まだ食材が登録されていません
            </p>
            <p className="text-sm text-neutral-dark-gray mt-2">
              「食材を追加」ボタンから登録してください
            </p>
          </Card>
        ) : (
          <div className="space-y-4">
            {INGREDIENT_CATEGORIES.map((category) => {
              const categoryIngredients = ingredients.filter(
                (ing) => ing.category === category.id
              )

              if (categoryIngredients.length === 0) return null

              return (
                <Card key={category.id}>
                  <h3 className="font-bold mb-3 flex items-center gap-2">
                    <span className="text-2xl">{category.icon}</span>
                    {category.name}
                  </h3>
                  <div className="grid grid-cols-2 gap-2">
                    {categoryIngredients.map((ingredient) => (
                      <div
                        key={ingredient.id}
                        className="relative p-3 bg-neutral-gray rounded-lg"
                      >
                        <div className="flex items-start justify-between">
                          <span className="font-medium">{ingredient.name}</span>
                          <div className="flex gap-1">
                            <button
                              onClick={() => toggleUseUpPriority(ingredient.id)}
                              className={`p-1 ${
                                ingredient.useUpPriority
                                  ? 'text-yellow-500'
                                  : 'text-gray-300'
                              }`}
                            >
                              <Star className="w-4 h-4" fill="currentColor" />
                            </button>
                            <button
                              onClick={() => removeIngredient(ingredient.id)}
                              className="p-1 text-red-500"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                        {ingredient.useUpPriority && (
                          <span className="text-xs text-yellow-600 mt-1 block">
                            使い切り
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </Card>
              )
            })}
          </div>
        )}

        {/* Add Ingredient Modal */}
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto">
              <h2 className="text-xl font-bold mb-4">食材を追加</h2>

              {!addMethod ? (
                <div className="space-y-3">
                  <button
                    onClick={() => setAddMethod('camera')}
                    className="w-full p-4 bg-neutral-gray rounded-xl hover:bg-accent-teal hover:text-white transition-colors flex items-center gap-3"
                  >
                    <Camera className="w-6 h-6" />
                    <span className="font-medium">冷蔵庫/レシートを撮影</span>
                  </button>
                  <button
                    onClick={() => setAddMethod('voice')}
                    className="w-full p-4 bg-neutral-gray rounded-xl hover:bg-accent-teal hover:text-white transition-colors flex items-center gap-3"
                  >
                    <Mic className="w-6 h-6" />
                    <span className="font-medium">音声で入力</span>
                  </button>
                  <button
                    onClick={() => setAddMethod('manual')}
                    className="w-full p-4 bg-neutral-gray rounded-xl hover:bg-accent-teal hover:text-white transition-colors flex items-center gap-3"
                  >
                    <Plus className="w-6 h-6" />
                    <span className="font-medium">手動で入力</span>
                  </button>
                  <Button
                    onClick={() => setShowAddModal(false)}
                    variant="secondary"
                    className="w-full mt-4"
                  >
                    キャンセル
                  </Button>
                </div>
              ) : addMethod === 'camera' ? (
                <div className="space-y-4">
                  <div className="bg-neutral-gray rounded-xl p-8 text-center">
                    <Camera className="w-16 h-16 mx-auto mb-4 text-neutral-dark-gray" />
                    <p className="text-neutral-dark-gray">
                      カメラ機能はデモ版では利用できません
                    </p>
                  </div>
                  <Button
                    onClick={() => setAddMethod(null)}
                    variant="secondary"
                    className="w-full"
                  >
                    戻る
                  </Button>
                </div>
              ) : addMethod === 'voice' ? (
                <div className="space-y-4">
                  <div className="bg-neutral-gray rounded-xl p-8 text-center">
                    <Mic className="w-16 h-16 mx-auto mb-4 text-neutral-dark-gray" />
                    <p className="text-neutral-dark-gray">
                      音声入力機能はデモ版では利用できません
                    </p>
                  </div>
                  <Button
                    onClick={() => setAddMethod(null)}
                    variant="secondary"
                    className="w-full"
                  >
                    戻る
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Category Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-2">カテゴリ</label>
                    <div className="grid grid-cols-3 gap-2">
                      {INGREDIENT_CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          onClick={() => setSelectedCategory(cat.id)}
                          className={`p-3 rounded-xl border-2 transition-all ${
                            selectedCategory === cat.id
                              ? 'border-accent-teal bg-accent-teal bg-opacity-10'
                              : 'border-neutral-gray bg-white'
                          }`}
                        >
                          <div className="text-2xl mb-1">{cat.icon}</div>
                          <div className="text-xs font-medium">{cat.name}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Search */}
                  <Input
                    placeholder="食材を検索"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />

                  {/* Ingredient Selection */}
                  <div className="max-h-64 overflow-y-auto">
                    <div className="grid grid-cols-2 gap-2">
                      {filteredSampleIngredients.map((ing) => (
                        <button
                          key={ing}
                          onClick={() => {
                            handleAddIngredient(ing, selectedCategory)
                            setAddMethod(null)
                            setShowAddModal(false)
                            setSearchQuery('')
                          }}
                          className="p-3 bg-neutral-gray rounded-lg hover:bg-accent-teal hover:text-white transition-colors text-left font-medium"
                        >
                          {ing}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    onClick={() => setAddMethod(null)}
                    variant="secondary"
                    className="w-full"
                  >
                    戻る
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
