"use client"

import { Star } from "lucide-react"
import { useState } from "react"


export function StarRating({
    rating,
    maxRating = 5,
    interactive = false,
    onRatingChange,
    size = "md",
}) {
  const [hoverRating, setHoverRating] = useState(0)
  const [selectedRating, setSelectedRating] = useState(rating)

  const displayRating = interactive ? (hoverRating || selectedRating) : rating

  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-5 w-5",
    lg: "h-7 w-7",
  }

  const handleClick = (value) => {
    if (!interactive) return
    setSelectedRating(value)
    onRatingChange?.(value)
  }

  return (
    <div className="flex items-center gap-1" role="img" aria-label={`Rating: ${displayRating} out of ${maxRating} stars`}>
      {Array.from({ length: maxRating }, (_, i) => {
        const value = i + 1
        const filled = value <= Math.floor(displayRating)
        const partial = !filled && value <= displayRating

        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            className={`${interactive ? "cursor-pointer transition-transform hover:scale-110" : "cursor-default"} focus:outline-none`}
            onMouseEnter={() => interactive && setHoverRating(value)}
            onMouseLeave={() => interactive && setHoverRating(0)}
            onClick={() => handleClick(value)}
          >
            <Star
              className={`${sizeClasses[size]} ${
                filled || partial
                  ? "fill-primary text-primary"
                  : "fill-muted text-muted-foreground"
              } transition-colors`}
            />
          </button>
        )
      })}
    </div>
  )
}
