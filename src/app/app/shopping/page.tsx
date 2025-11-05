'use client'

import { useState } from 'react'
import { useStore } from '@/store/useStore'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { ShoppingCart, Plus, Check, Edit2 } from 'lucide-react'
import type { ShoppingList, ShoppingCategory } from '@/types'

const ESSENTIALS = ['牛乳', '卵', '食パン', 'ハム', 'バター', 'ヨーグルト']

const generateShoppingList = (days: number): ShoppingCategory[] => {
  return [
    {
      category: '青菜類',
      items: ['小松菜', 'ほうれん草', 'チンゲン菜'],
      quantity: '2種類',
      usage: 'サラダ+炒めものに',
    },
    {
      category: 'きのこ類',
      items: ['しめじ', 'えのき', 'しいたけ'],
      quantity: '2種類',
      usage: '炒め物や汁物に',
    },
    {
      category: '根菜類',
      items: ['にんじん', '玉ねぎ', 'じゃがいも', '大根'],
      quantity: '2〜3種類',
      usage: '煮物やカレーに',
      priority: '玉ねぎとにんじんを優先',
    },
    {
      category: '肉・魚',
      items: ['鶏もも肉', '豚バラ肉', 'サーモン'],
      quantity: '2〜3種類',
      usage: 'メインディッシュ用',
    },
    {
      category: '豆腐・大豆製品',
      items: ['豆腐', '納豆', '厚揚げ'],
      quantity: '1〜2種類',
      usage: '副菜や汁物に',
    },
  ]
}

export default function ShoppingPage() {
  const shoppingLists = useStore((state) => state.shoppingLists)
  const addShoppingList = useStore((state) => state.addShoppingList)

  const [showCreateModal, setShowCreateModal] = useState(false)
  const [selectedDays, setSelectedDays] = useState(3)
  const [currentList, setCurrentList] = useState<ShoppingList | null>(null)
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set())
  const [checkedEssentials, setCheckedEssentials] = useState<Set<string>>(new Set())

  const handleCreateList = () => {
    const categories = generateShoppingList(selectedDays)
    const newList: ShoppingList = {
      id: Date.now().toString(),
      days: selectedDays,
      categories,
      essentials: ESSENTIALS,
      createdDate: new Date(),
    }

    addShoppingList(newList)
    setCurrentList(newList)
    setShowCreateModal(false)
    setCheckedItems(new Set())
    setCheckedEssentials(new Set())
  }

  const toggleItem = (item: string) => {
    setCheckedItems((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(item)) {
        newSet.delete(item)
      } else {
        newSet.add(item)
      }
      return newSet
    })
  }

  const toggleEssential = (item: string) => {
    setCheckedEssentials((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(item)) {
        newSet.delete(item)
      } else {
        newSet.add(item)
      }
      return newSet
    })
  }

  const activeList = currentList || shoppingLists[shoppingLists.length - 1]

  return (
    <div className="min-h-screen bg-primary-light-pink p-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold text-primary-pink mb-6">買い物アシスト</h1>

        {/* Create Shopping List Button */}
        <Button
          onClick={() => setShowCreateModal(true)}
          className="w-full mb-6"
        >
          <Plus className="w-5 h-5 mr-2" />
          買い物リストを作成
        </Button>

        {/* Active Shopping List */}
        {activeList ? (
          <div className="space-y-4">
            {/* Header */}
            <Card>
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-bold text-lg">{activeList.days}日分の買い物リスト</h2>
                  <p className="text-sm text-neutral-dark-gray">
                    {new Date(activeList.createdDate).toLocaleDateString('ja-JP')}
                  </p>
                </div>
                <ShoppingCart className="w-6 h-6 text-accent-teal" />
              </div>
            </Card>

            {/* Essentials */}
            <Card>
              <h3 className="font-bold mb-3">定番品</h3>
              <div className="flex flex-wrap gap-2">
                {activeList.essentials.map((item) => (
                  <button
                    key={item}
                    onClick={() => toggleEssential(item)}
                    className={`px-4 py-2 rounded-pill text-sm font-medium transition-all ${
                      checkedEssentials.has(item)
                        ? 'bg-accent-teal text-white line-through'
                        : 'bg-neutral-gray text-neutral-dark-gray hover:bg-accent-light-teal'
                    }`}
                  >
                    {checkedEssentials.has(item) && <Check className="w-4 h-4 inline mr-1" />}
                    {item}
                  </button>
                ))}
              </div>
            </Card>

            {/* Categories */}
            {activeList.categories.map((category) => (
              <Card key={category.category}>
                <h3 className="font-bold mb-2">{category.category}</h3>
                <div className="mb-3">
                  <div className="text-sm text-neutral-dark-gray mb-1">
                    目安: {category.quantity}
                  </div>
                  {category.usage && (
                    <div className="text-sm text-neutral-dark-gray mb-1">
                      用途: {category.usage}
                    </div>
                  )}
                  {category.priority && (
                    <div className="text-sm text-accent-teal font-medium">
                      💡 {category.priority}
                    </div>
                  )}
                </div>
                <div className="space-y-2">
                  {category.items.map((item) => (
                    <button
                      key={item}
                      onClick={() => toggleItem(item)}
                      className={`w-full p-3 rounded-lg text-left transition-all flex items-center justify-between ${
                        checkedItems.has(item)
                          ? 'bg-accent-teal bg-opacity-10 line-through'
                          : 'bg-neutral-gray hover:bg-accent-light-teal hover:bg-opacity-20'
                      }`}
                    >
                      <span className="font-medium">{item}</span>
                      {checkedItems.has(item) && (
                        <Check className="w-5 h-5 text-accent-teal" />
                      )}
                    </button>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="text-center py-8">
            <ShoppingCart className="w-16 h-16 mx-auto mb-4 text-neutral-dark-gray" />
            <p className="text-neutral-dark-gray">
              まだ買い物リストがありません
            </p>
            <p className="text-sm text-neutral-dark-gray mt-2">
              「買い物リストを作成」ボタンから作成してください
            </p>
          </Card>
        )}

        {/* Create Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-6 z-50">
            <div className="bg-white rounded-2xl p-6 max-w-md w-full">
              <h2 className="text-xl font-bold mb-4">買い物リストを作成</h2>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-3">何日分の買い物ですか?</label>
                <div className="grid grid-cols-3 gap-3">
                  {[3, 5, 7].map((days) => (
                    <button
                      key={days}
                      onClick={() => setSelectedDays(days)}
                      className={`p-4 rounded-xl border-2 transition-all ${
                        selectedDays === days
                          ? 'border-accent-teal bg-accent-teal text-white'
                          : 'border-neutral-gray bg-white'
                      }`}
                    >
                      <div className="text-2xl font-bold">{days}日</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={() => setShowCreateModal(false)}
                  variant="secondary"
                  className="flex-1"
                >
                  キャンセル
                </Button>
                <Button onClick={handleCreateList} className="flex-1">
                  作成
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
