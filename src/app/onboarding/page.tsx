'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useStore } from '@/store/useStore'
import { KukuruCharacter } from '@/components/ui/KukuruCharacter'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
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

export default function OnboardingPage() {
  const router = useRouter()
  const setSettings = useStore((state) => state.setSettings)

  const [step, setStep] = useState(1)
  const [selectedSeasonings, setSelectedSeasonings] = useState<string[]>([])
  const [customSeasoning, setCustomSeasoning] = useState('')
  const [cookingTime, setCookingTime] = useState(30)
  const [servings, setServings] = useState(2)
  const [dishes, setDishes] = useState(2)
  const [ngIngredients, setNgIngredients] = useState('')

  const toggleSeasoning = (id: string) => {
    setSelectedSeasonings((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  const addCustomSeasoning = () => {
    if (customSeasoning.trim()) {
      setSelectedSeasonings((prev) => [...prev, customSeasoning.trim()])
      setCustomSeasoning('')
    }
  }

  const handleComplete = () => {
    const settings: OnboardingSettings = {
      seasonings: selectedSeasonings,
      cookingTime,
      servings,
      dishes,
      ngIngredients: ngIngredients.split(',').map((s) => s.trim()).filter(Boolean),
    }

    setSettings(settings)
    localStorage.setItem('kukuru_onboarding_completed', 'true')
    router.push('/app')
  }

  return (
    <div className="min-h-screen bg-primary-light-pink p-6">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <KukuruCharacter size="lg" className="mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-primary-pink mb-2">
            キッチンAI ククル
          </h1>
          <p className="text-neutral-dark-gray">
            はじめての設定をしましょう
          </p>
        </div>

        {/* Progress */}
        <div className="flex gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div
              key={s}
              className={`flex-1 h-2 rounded-full ${
                s <= step ? 'bg-accent-teal' : 'bg-neutral-gray'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Seasonings */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-2">常備している調味料</h2>
              <p className="text-sm text-neutral-dark-gray mb-4">
                お持ちの調味料を選択してください
              </p>
            </div>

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

            <div className="flex gap-2">
              <Input
                placeholder="その他の調味料を追加"
                value={customSeasoning}
                onChange={(e) => setCustomSeasoning(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addCustomSeasoning()}
              />
              <Button onClick={addCustomSeasoning} variant="secondary">
                追加
              </Button>
            </div>

            {selectedSeasonings.filter(
              (s) => !COMMON_SEASONINGS.some((cs) => cs.name === s)
            ).length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedSeasonings
                  .filter((s) => !COMMON_SEASONINGS.some((cs) => cs.name === s))
                  .map((s) => (
                    <span
                      key={s}
                      className="px-3 py-1 bg-accent-teal text-white rounded-pill text-sm"
                    >
                      {s}
                    </span>
                  ))}
              </div>
            )}

            <Button onClick={() => setStep(2)} className="w-full">
              次へ
            </Button>
          </div>
        )}

        {/* Step 2: Cooking Time */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-2">調理時間</h2>
              <p className="text-sm text-neutral-dark-gray mb-4">
                1回の料理にかけられる平均時間を選択してください
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {COOKING_TIMES.map((time) => (
                <button
                  key={time}
                  onClick={() => setCookingTime(time)}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    cookingTime === time
                      ? 'border-accent-teal bg-accent-teal text-white'
                      : 'border-neutral-gray bg-white'
                  }`}
                >
                  <div className="text-2xl font-bold">{time}分</div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button onClick={() => setStep(1)} variant="secondary" className="flex-1">
                戻る
              </Button>
              <Button onClick={() => setStep(3)} className="flex-1">
                次へ
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Servings & Dishes */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-2">人数と品数</h2>
              <p className="text-sm text-neutral-dark-gray mb-4">
                献立を作成する人数と品数を設定してください
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">人数</label>
                <div className="flex items-center gap-4">
                  <Button
                    onClick={() => setServings(Math.max(1, servings - 1))}
                    variant="secondary"
                    size="sm"
                  >
                    -
                  </Button>
                  <span className="text-2xl font-bold w-16 text-center">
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

              <div>
                <label className="block text-sm font-medium mb-2">品数</label>
                <div className="flex items-center gap-4">
                  <Button
                    onClick={() => setDishes(Math.max(1, dishes - 1))}
                    variant="secondary"
                    size="sm"
                  >
                    -
                  </Button>
                  <span className="text-2xl font-bold w-16 text-center">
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

            <div className="flex gap-3">
              <Button onClick={() => setStep(2)} variant="secondary" className="flex-1">
                戻る
              </Button>
              <Button onClick={() => setStep(4)} className="flex-1">
                次へ
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: NG Ingredients */}
        {step === 4 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold mb-2">NG食材</h2>
              <p className="text-sm text-neutral-dark-gray mb-4">
                アレルギーや苦手な食材があれば入力してください（カンマ区切り）
              </p>
            </div>

            <Input
              placeholder="例: えび, そば, ピーナッツ"
              value={ngIngredients}
              onChange={(e) => setNgIngredients(e.target.value)}
              label="NG食材（任意）"
            />

            <div className="flex gap-3">
              <Button onClick={() => setStep(3)} variant="secondary" className="flex-1">
                戻る
              </Button>
              <Button onClick={handleComplete} className="flex-1">
                完了
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
