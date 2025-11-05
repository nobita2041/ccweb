interface KukuruCharacterProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function KukuruCharacter({ size = 'md', className = '' }: KukuruCharacterProps) {
  const sizeMap = {
    sm: 'w-12 h-12',
    md: 'w-24 h-24',
    lg: 'w-32 h-32',
  }

  return (
    <div className={`${sizeMap[size]} ${className} flex items-center justify-center`}>
      {/* Kukuru Character - White round body with chef hat */}
      <div className="relative">
        {/* Chef Hat */}
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-8 bg-white border-2 border-neutral-gray rounded-t-full"></div>
        <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-20 h-4 bg-white border-2 border-neutral-gray rounded-full"></div>

        {/* Body */}
        <div className="w-20 h-20 bg-white border-2 border-neutral-gray rounded-full flex items-center justify-center">
          {/* Face */}
          <div className="relative">
            {/* Eyes */}
            <div className="flex gap-3 mb-2">
              <div className="w-2 h-2 bg-neutral-dark-gray rounded-full"></div>
              <div className="w-2 h-2 bg-neutral-dark-gray rounded-full"></div>
            </div>
            {/* Smile */}
            <div className="w-8 h-4 border-b-2 border-neutral-dark-gray rounded-b-full mx-auto"></div>
          </div>
        </div>
      </div>
    </div>
  )
}
