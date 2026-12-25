import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

// Declares our type scale so text sizes are not mistaken for text colors.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        'display-xl',
        'display-md',
        'display-sm',
        'title-md',
        'title-sm',
        'body-md',
        'body-sm',
        'caption',
        'button',
      ],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
