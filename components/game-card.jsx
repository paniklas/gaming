import Image from "next/image"
import Link from "next/link"
import { Star } from "lucide-react"



export function GameCard({ game }) {
  return (
    <Link href={`/game/${game.id}`} className="group block">
      <article className="overflow-hidden rounded-xl bg-card transition-all duration-300 hover:ring-2 hover:ring-primary/50 hover:shadow-lg hover:shadow-primary/10">
        <div className="relative aspect-3/4 overflow-hidden">
          <Image
            src={game.coverImage}
            alt={game.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-linear-to-t from-card via-transparent to-transparent opacity-60" />
          <div className="absolute bottom-3 left-3 right-3">
            <div className="flex flex-wrap gap-1.5">
              {game.genre.slice(0, 2).map((g) => (
                <span
                  key={g}
                  className="rounded-full bg-secondary/80 px-2 py-0.5 text-xs font-medium text-secondary-foreground backdrop-blur-sm"
                >
                  {g}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="p-4">
          <h3 className="text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
            {game.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
            {game.description}
          </p>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <Star className="h-4 w-4 fill-primary text-primary" />
              <span className="text-sm font-medium text-foreground">{game.rating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">
                ({game.reviewCount.toLocaleString()})
              </span>
            </div>
            <span className="text-xs text-muted-foreground">{game.platform[0]}</span>
          </div>
        </div>
      </article>
    </Link>
  )
}
