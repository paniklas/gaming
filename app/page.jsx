import { GameCard } from "@/components/game-card";
import { games } from "@/lib/games";
import { Star, TrendingUp, Sparkles } from "lucide-react";

export default function HomePage() {
  const topRatedGames = [...games].sort((a, b) => b.rating - a.rating)
  const featuredGame = topRatedGames[0]

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-primary/10" />
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-foreground">Discover Your Next Adventure</span>
            </div>
            <h1 className="mt-6 text-pretty text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Find & Rate Your
              <span className="mt-2 block text-primary">Favorite Games</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Explore thousands of games with community ratings and detailed reviews. 
              Join millions of gamers sharing their experiences.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Star className="h-5 w-5 fill-primary text-primary" />
                <span className="font-medium">100K+ Ratings</span>
              </div>
              <div className="h-4 w-px bg-border" />
              <div className="flex items-center gap-2 text-muted-foreground">
                <TrendingUp className="h-5 w-5 text-primary" />
                <span className="font-medium">500+ Games</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Game */}
      {featuredGame && (
        <section className="border-b border-border">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2">
              <div className="h-px flex-1 bg-linear-to-r from-transparent via-border to-transparent" />
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary">Featured</h2>
              <div className="h-px flex-1 bg-linear-to-r from-transparent via-border to-transparent" />
            </div>
            <div className="mt-8 overflow-hidden rounded-2xl bg-card ring-1 ring-border">
              <div className="grid gap-6 lg:grid-cols-2">
                <div
                  className="relative aspect-video bg-cover bg-center lg:aspect-auto lg:h-full"
                  style={{ backgroundImage: `url(${featuredGame.coverImage})` }}
                >
                  <div className="absolute inset-0 bg-linear-to-r from-card via-card/50 to-transparent lg:bg-linear-to-r" />
                </div>
                <div className="flex flex-col justify-center p-6 lg:p-10">
                  <div className="flex flex-wrap gap-2">
                    {featuredGame.genre.map((g) => (
                      <span
                        key={g}
                        className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                      >
                        {g}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-4 text-3xl font-bold text-card-foreground">{featuredGame.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{featuredGame.description}</p>
                  <div className="mt-6 flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Star className="h-6 w-6 fill-primary text-primary" />
                      <span className="text-2xl font-bold text-foreground">{featuredGame.rating.toFixed(1)}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">
                      {featuredGame.reviewCount.toLocaleString()} reviews
                    </span>
                  </div>
                  <a
                    href={`/game/${featuredGame.id}`}
                    className="mt-6 inline-flex w-fit items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    View Details
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* All Games Grid */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">All Games</h2>
              <p className="mt-1 text-muted-foreground">Browse our collection of top-rated games</p>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <button className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">
                All
              </button>
              <button className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80">
                RPG
              </button>
              <button className="rounded-full bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground transition-colors hover:bg-secondary/80">
                Action
              </button>
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
