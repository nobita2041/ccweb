'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export default function Home() {
  const router = useRouter()

  useEffect(() => {
    // Check if user has completed onboarding
    const hasCompletedOnboarding = localStorage.getItem('kukuru_onboarding_completed')

    if (!hasCompletedOnboarding) {
      router.push('/onboarding')
    } else {
      router.push('/app')
    }
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-primary-pink">キッチンAI ククル</h1>
        <p className="mt-4 text-neutral-dark-gray">Loading...</p>
      </div>
    </div>
  )
}
