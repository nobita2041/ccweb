'use client'

import { useState, useRef, useEffect } from 'react'
import { useStore } from '@/store/useStore'
import { KukuruCharacter } from '@/components/ui/KukuruCharacter'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Clock, ChefHat, Users } from 'lucide-react'
import type { ChatMessage, MealPattern, Recipe } from '@/types'

// Sample meal patterns for demo
const SAMPLE_PATTERNS: MealPattern[] = [
  {
    id: '1',
    name: '和風おかず',
    mainDish: {
      id: 'm1',
      name: '鶏の照り焼き',
      type: 'main',
      ingredients: ['鶏もも肉', '醤油', 'みりん', '砂糖'],
      instructions: ['鶏肉を一口大に切る', 'フライパンで焼く', 'タレを絡める'],
      cookingTime: 20,
    },
    sideDishes: [
      {
        id: 's1',
        name: '小松菜のごま和え',
        type: 'side',
        ingredients: ['小松菜', 'ごま', '醤油', '砂糖'],
        instructions: ['小松菜を茹でる', 'ごまと調味料で和える'],
        cookingTime: 10,
      },
      {
        id: 's2',
        name: '大根の煮物',
        type: 'side',
        ingredients: ['大根', '醤油', 'みりん', 'だし'],
        instructions: ['大根を切る', '煮込む'],
        cookingTime: 15,
      },
    ],
  },
  {
    id: '2',
    name: '洋風おかず',
    mainDish: {
      id: 'm2',
      name: 'ハンバーグ',
      type: 'main',
      ingredients: ['豚ひき肉', '玉ねぎ', 'パン粉', '卵'],
      instructions: ['材料を混ぜる', '成形する', '焼く'],
      cookingTime: 25,
    },
    sideDishes: [
      {
        id: 's3',
        name: 'コールスローサラダ',
        type: 'side',
        ingredients: ['キャベツ', 'にんじん', 'マヨネーズ', '酢'],
        instructions: ['野菜を千切りにする', 'ドレッシングで和える'],
        cookingTime: 10,
      },
    ],
  },
  {
    id: '3',
    name: '中華風おかず',
    mainDish: {
      id: 'm3',
      name: '麻婆豆腐',
      type: 'main',
      ingredients: ['豆腐', '豚ひき肉', '豆板醤', '醤油'],
      instructions: ['ひき肉を炒める', '豆腐を加える', '調味料で味付け'],
      cookingTime: 20,
    },
    sideDishes: [
      {
        id: 's4',
        name: 'チンゲン菜の炒め物',
        type: 'side',
        ingredients: ['チンゲン菜', 'にんにく', 'ごま油', '中華だし'],
        instructions: ['にんにくを炒める', 'チンゲン菜を加えて炒める'],
        cookingTime: 8,
      },
    ],
  },
]

export default function ChatPage() {
  const settings = useStore((state) => state.settings)
  const ingredients = useStore((state) => state.ingredients)
  const chatMessages = useStore((state) => state.chatMessages)
  const addChatMessage = useStore((state) => state.addChatMessage)

  const [mealType, setMealType] = useState<'single' | 'bulk'>('single')
  const [showRequest, setShowRequest] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Initial greeting
    if (chatMessages.length === 0) {
      const greeting: ChatMessage = {
        id: Date.now().toString(),
        sender: 'kukuru',
        content: 'こんにちは!今日の献立を一緒に考えましょう。何かリクエストはありますか?',
        timestamp: new Date(),
      }
      addChatMessage(greeting)
    }
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatMessages])

  const handleRequest = (type: 'use-ingredient' | 'want-to-eat' | 'suggest-random') => {
    let userMessage = ''
    let kukuruResponse = ''

    switch (type) {
      case 'use-ingredient':
        userMessage = '使いたい食材があります'
        kukuruResponse = '素晴らしいですね!どの食材を使いたいですか?'
        break
      case 'want-to-eat':
        userMessage = '食べたいものがあります'
        kukuruResponse = '何が食べたいですか?教えてください!'
        break
      case 'suggest-random':
        userMessage = 'おまかせで提案して'
        kukuruResponse = `${settings?.servings || 2}人分の献立を考えました!いくつかパターンを提案しますね。`
        break
    }

    // Add user message
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      content: userMessage,
      timestamp: new Date(),
    }
    addChatMessage(userMsg)

    // Add Kukuru response with patterns
    setTimeout(() => {
      const kukuruMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'kukuru',
        content: kukuruResponse,
        timestamp: new Date(),
        mealPatterns: type === 'suggest-random' ? SAMPLE_PATTERNS : undefined,
      }
      addChatMessage(kukuruMsg)
      setShowRequest(false)
    }, 500)
  }

  const handleChangePattern = (patternId: string) => {
    const msg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'kukuru',
      content: '別のパターンを考えてみますね!',
      timestamp: new Date(),
    }
    addChatMessage(msg)
  }

  return (
    <div className="min-h-screen bg-primary-light-pink">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white p-4 border-b-2 border-neutral-gray">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <KukuruCharacter size="sm" />
              <div>
                <h1 className="font-bold text-lg">ククル</h1>
                <p className="text-xs text-neutral-dark-gray">献立アシスタント</p>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setMealType('single')}
                className={`px-4 py-2 rounded-pill text-sm font-medium transition-colors ${
                  mealType === 'single'
                    ? 'bg-accent-teal text-white'
                    : 'bg-neutral-gray text-neutral-dark-gray'
                }`}
              >
                1食献立
              </button>
              <button
                onClick={() => setMealType('bulk')}
                className={`px-4 py-2 rounded-pill text-sm font-medium transition-colors ${
                  mealType === 'bulk'
                    ? 'bg-accent-teal text-white'
                    : 'bg-neutral-gray text-neutral-dark-gray'
                }`}
              >
                まとめて
              </button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="p-4 space-y-4">
          {chatMessages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[80%] ${message.sender === 'user' ? 'order-2' : ''}`}>
                {message.sender === 'kukuru' && (
                  <div className="flex items-start gap-2 mb-1">
                    <KukuruCharacter size="sm" />
                  </div>
                )}
                <div
                  className={`p-3 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-accent-teal text-white'
                      : 'bg-white text-neutral-dark-gray'
                  }`}
                >
                  {message.content}
                </div>

                {/* Meal Patterns */}
                {message.mealPatterns && (
                  <div className="mt-4 space-y-3">
                    {message.mealPatterns.map((pattern) => (
                      <Card key={pattern.id}>
                        <h3 className="font-bold text-lg mb-3 flex items-center gap-2">
                          <ChefHat className="w-5 h-5 text-accent-teal" />
                          パターン{pattern.id}: {pattern.name}
                        </h3>

                        {/* Main Dish */}
                        <div className="mb-3 p-3 bg-primary-light-pink rounded-lg">
                          <div className="text-xs text-neutral-dark-gray mb-1">主菜</div>
                          <div className="font-bold">{pattern.mainDish.name}</div>
                          <div className="flex items-center gap-2 mt-1 text-xs text-neutral-dark-gray">
                            <Clock className="w-3 h-3" />
                            {pattern.mainDish.cookingTime}分
                          </div>
                        </div>

                        {/* Side Dishes */}
                        <div className="mb-4">
                          <div className="text-xs text-neutral-dark-gray mb-2">副菜</div>
                          <div className="space-y-2">
                            {pattern.sideDishes.map((dish) => (
                              <div key={dish.id} className="p-2 bg-neutral-gray rounded-lg">
                                <div className="font-medium text-sm">{dish.name}</div>
                                <div className="flex items-center gap-2 mt-1 text-xs text-neutral-dark-gray">
                                  <Clock className="w-3 h-3" />
                                  {dish.cookingTime}分
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                          <Button size="sm" className="flex-1">
                            レシピを見る
                          </Button>
                          <Button
                            size="sm"
                            variant="secondary"
                            onClick={() => handleChangePattern(pattern.id)}
                            className="flex-1"
                          >
                            変更する
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Request Buttons */}
        {showRequest && (
          <div className="fixed bottom-24 left-0 right-0 p-4">
            <div className="max-w-2xl mx-auto space-y-2">
              <Button
                onClick={() => handleRequest('use-ingredient')}
                variant="secondary"
                className="w-full"
              >
                使いたい食材がある
              </Button>
              <Button
                onClick={() => handleRequest('want-to-eat')}
                variant="secondary"
                className="w-full"
              >
                食べたいものがある
              </Button>
              <Button
                onClick={() => handleRequest('suggest-random')}
                className="w-full"
              >
                おまかせで提案して
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
