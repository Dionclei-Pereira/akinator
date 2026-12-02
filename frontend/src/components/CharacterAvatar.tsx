import { useState } from 'react'
import type { Character } from '../lib/types'

const sizeClasses = {
  sm: 'h-12 w-12 text-lg',
  md: 'h-16 w-16 text-2xl',
  lg: 'h-28 w-28 text-5xl',
}

type CharacterAvatarProps = {
  character: Pick<Character, 'name' | 'image'>
  size?: keyof typeof sizeClasses
}

export function CharacterAvatar({ character, size = 'md' }: CharacterAvatarProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null)
  const className = `flex shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-violet-500/30 to-indigo-500/10 font-semibold text-white ${sizeClasses[size]}`

  if (character.image && failedImage !== character.image) {
    return (
      <img
        src={character.image}
        alt={character.name}
        onError={() => setFailedImage(character.image)}
        className={`${className} object-cover`}
      />
    )
  }

  return <div className={className}>{character.name.charAt(0).toUpperCase()}</div>
}
