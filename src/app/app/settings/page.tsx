'use client'

import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Settings, Clock, Users, ChefHat } from 'lucide-react'
import type { OnboardingSettings } from '@/types'

const COMMON_SEASONINGS = [
  { id: 'soy-sauce', name: '醤油', icon: '🍶' },
  { id: 'salt', name: '塩', icon: '🧂' },
  { id: 'sugar', name: '砂糖', icon: '🍬' },
  { id: 'vinegar', name: '酢', icon: '🍾' },
  { id: 'mirin', name: 'みりん', icon: '🍶' },
  { id: 'sake', name: '料理酒', icon: '🍶' },
  { id: 'oyster-sauce', name: 'オイスターソース', icon: '🦪' },
  { id: 'chinese-stock', name: '中華だし', icon: '🥘' },
  { id: 'garlic-tube', name: 'にんにくチューブ', icon: '🧄' },
  { id: 'ginger-tube', name: 'しょうがチューブ', icon: '🫚' },
  { id: 'miso', name: '味噌', icon: '🍜' },
  { id: 'sesame-oil', name: 'ごま油', icon: '🛢️' },
]

const COOKING_TIMES = [15, 30, 40, 60]

export default function SettingsPage() {
  const settings = useStore((state) => state.settings)
  const setSettings = useStore((state) => state.setSettings)

  const [editMode, setEditMode] = useState(false)
  const [selectedSeasonings, setSelectedSeasonings] = useState<string[]>(
    settings?.seasonings || []
  )
  const [cookingTime, setCookingTime] = useState(settings?.cookingTime || 30)
  const [servings, setServings] = useState(settings?.servings || 2)
  const [dishes, setDishes] = useState(settings?.dishes || 2)
  const [ngIngredients, setNgIngredients] = useState(
    settings?.ngIngredients.join(', ') || ''
  )

  const toggleSeasoning = (name: string) => {
    setSelectedSeasonings((prev) =>
      prev.includes(name) ? prev.filter((s) => s !== name) : [...prev, name]
    )
  }

  const handleSave = () => {
    const newSettings: OnboardingSettings = {
      seasonings: selectedSeasonings,
      cookingTime,
      servings,
      dishes,
      ngIngredients: ngIngredients.split(',').map((s) => s.trim()).filter(Boolean),
    }

    setSettings(newSettings)
    setEditMode(false)
  }

  const handleCancel = () => {
    setSelectedSeasonings(settings?.seasonings || [])
    setCookingTime(settings?.cookingTime || 30)
    setServings(settings?.servings || 2)
    setDishes(settings?.dishes || 2)
    setNgIngredients(settings?.ngIngredients.join(', ') || '')
    setEditMode(false)
  }

  return (
    <div className="min-h-screen bg-primary-light-pink p-6">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-primary-pink flex items-center gap-2">
            <Settings className="w-7 h-7" />
            献立条件
          </h1>
          {!editMode && (
            <Button onClick={() => setEditMode(true)} variant="secondary">
              編集
            </Button>
          )}
        </div>

        {editMode ? (
          <div className="space-y-6">
            {/* Seasonings */}
            <Card>
              <h2 className="font-bold mb-3">常備している調味料</h2>
              <div className="grid grid-cols-3 gap-3">
                {COMMON_SEASONINGS.map((seasoning) => (
                  <button
                    key={seasoning.id}
                    onClick={() => toggleSeasoning(seasoning.name)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      selectedSeasonings.includes(seasoning.name)
                        ? 'border-accent-teal bg-accent-teal bg-opacity-10'
                        : 'border-neutral-gray bg-white'
                    }`}
                  >
                    <div className="text-3xl mb-2">{seasoning.icon}</div>
                    <div className="text-sm font-medium">{seasoning.name}</div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Cooking Time */}
            <Card>
              <h2 className="font-bold mb-3 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                調理時間
              </h2>
              <div className="grid grid-cols-4 gap-3">
                {COOKING_TIMES.map((time) => (
                  <button
                    key={time}
                    onClick={() => setCookingTime(time)}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      cookingTime === time
                        ? 'border-accent-teal bg-accent-teal text-white'
                        : 'border-neutral-gray bg-white'
                    }`}
                  >
                    <div className="text-xl font-bold">{time}分</div>
                  </button>
                ))}
              </div>
            </Card>

            {/* Servings & Dishes */}
            <Card>
              <h2 className="font-bold mb-3 flex items-center gap-2">
                <Users className="w-5 h-5" />
                人数と品数
              </h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-medium">人数</span>
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={() => setServings(Math.max(1, servings - 1))}
                      variant="secondary"
                      size="sm"
                    >
                      -
                    </Button>
                    <span className="text-xl font-bold w-16 text-center">
                      {servings}人
                    </span>
                    <Button
                      onClick={() => setServings(servings + 1)}
                      variant="secondary"
                      size="sm"
                    >
                      +
                    </Button>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium">品数</span>
                  <div className="flex items-center gap-4">
                    <Button
                      onClick={() => setDishes(Math.max(1, dishes - 1))}
                      variant="secondary"
                      size="sm"
                    >
                      -
                    </Button>
                    <span className="text-xl font-bold w-16 text-center">
                      {dishes}品
                    </span>
                    <Button
                      onClick={() => setDishes(dishes + 1)}
                      variant="secondary"
                      size="sm"
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* NG Ingredients */}
            <Card>
              <h2 className="font-bold mb-3">NG食材</h2>
              <Input
                placeholder="例: えび, そば, ピーナッツ"
                value={ngIngredients}
                onChange={(e) => setNgIngredients(e.target.value)}
              />
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <Button onClick={handleCancel} variant="secondary" className="flex-1">
                キャンセル
              </Button>
              <Button onClick={handleSave} className="flex-1">
                保存
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Seasonings */}
            <Card>
              <h2 className="font-bold mb-3">常備している調味料</h2>
              <div className="flex flex-wrap gap-2">
                {settings?.seasonings.map((seasoning) => (
                  <span
                    key={seasoning}
                    className="px-4 py-2 bg-accent-teal bg-opacity-10 text-accent-teal rounded-pill text-sm font-medium"
                  >
                    {seasoning}
                  </span>
                ))}
              </div>
            </Card>

            {/* Cooking Time */}
            <Card>
              <h2 className="font-bold mb-2 flex items-center gap-2">
                <Clock className="w-5 h-5" />
                調理時間
              </h2>
              <p className="text-2xl font-bold text-accent-teal">
                {settings?.cookingTime}分
              </p>
            </Card>

            {/* Servings & Dishes */}
            <Card>
              <h2 className="font-bold mb-3 flex items-center gap-2">
                <Users className="w-5 h-5" />
                人数と品数
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-neutral-dark-gray mb-1">人数</p>
                  <p className="text-2xl font-bold text-accent-teal">
                    {settings?.servings}人
                  </p>
                </div>
                <div>
                  <p className="text-sm text-neutral-dark-gray mb-1">品数</p>
                  <p className="text-2xl font-bold text-accent-teal">
                    {settings?.dishes}品
                  </p>
                </div>
              </div>
            </Card>

            {/* NG Ingredients */}
            {settings?.ngIngredients && settings.ngIngredients.length > 0 && (
              <Card>
                <h2 className="font-bold mb-3">NG食材</h2>
                <div className="flex flex-wrap gap-2">
                  {settings.ngIngredients.map((ingredient) => (
                    <span
                      key={ingredient}
                      className="px-4 py-2 bg-red-100 text-red-600 rounded-pill text-sm font-medium"
                    >
                      {ingredient}
                    </span>
                  ))}
                </div>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
