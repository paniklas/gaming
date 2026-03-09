import { StarRating } from "@/components/star-rating";
import { getGameById, games } from "@/lib/games";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, Building2, Gamepad2, Monitor, Star, Users } from "lucide-react";

export async function generateStaticParams() {
    return games.map((game) => ({
        id: game.id,
    }))
}

export async function generateMetadata({ params }) {
    const { id } = await params
    const game = getGameById(id)

    if (!game) {
        return {
            title: "Game Not Found - GameRate",
        }
  }

    return {
        title: `${game.title} - GameRate`,
        description: game.description,
    }
}

export default async function GamePage({ params }) {
    const { id } = await params
    const game = getGameById(id)

    if (!game) {
        notFound()
    }

  const relatedGames = games
    .filter((g) => g.id !== game.id)
    .filter((g) => g.genre.some((genre) => game.genre.includes(genre)))
    .slice(0, 3)

    return (
        <div className="min-h-screen bg-background">

            {/* Back Button */}
            <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Back to Games
                </Link>
            </div>

            {/* Game Hero */}
            <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-3">
                    {/* Cover Image */}
                    <div className="lg:col-span-1">
                        <div className="overflow-hidden rounded-2xl ring-1 ring-border">
                            <div className="relative aspect-3/4">
                                <Image
                                    src={game.coverImage}
                                    alt={game.title}
                                    fill
                                    className="object-cover"
                                    priority
                                    sizes="(max-width: 1024px) 100vw, 33vw"
                                />
                        </div>
                    </div>
                </div>

                {/* Game Info */}
                <div className="lg:col-span-2">
                    <div className="flex flex-wrap gap-2">
                        {game.genre.map((g) => (
                            <span
                                key={g}
                                className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary"
                            >
                                {g}
                            </span>
                        ))}
                    </div>

                    <h1 className="mt-4 text-balance text-3xl font-bold text-foreground sm:text-4xl lg:text-5xl">
                        {game.title}
                    </h1>

                    <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
                        {game.description}
                    </p>

                    {/* Rating Section */}
                    <div className="mt-8 flex flex-wrap items-center gap-6 rounded-xl bg-card p-6 ring-1 ring-border">
                        <div className="flex flex-col items-center">
                            <div className="flex items-center gap-2">
                                <Star className="h-8 w-8 fill-primary text-primary" />
                                <span className="text-4xl font-bold text-foreground">{game.rating.toFixed(1)}</span>
                            </div>
                            <span className="mt-1 text-sm text-muted-foreground">Average Rating</span>
                        </div>
                    <div className="h-12 w-px bg-border" />
                        <div className="flex flex-col">
                            <StarRating rating={game.rating} size="lg" />
                            <span className="mt-2 text-sm text-muted-foreground">
                                Based on {game.reviewCount.toLocaleString()} reviews
                            </span>
                        </div>
                    </div>

                    {/* Game Details Grid */}
                    <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div className="flex items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
                            <Calendar className="h-5 w-5 text-primary" />
                            <div>
                                <p className="text-xs text-muted-foreground">Release Date</p>
                                <p className="font-medium text-foreground">
                                    {new Date(game.releaseDate).toLocaleDateString("en-US", {
                                    year: "numeric",
                                    month: "long",
                                    day: "numeric",
                                    })}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
                            <Building2 className="h-5 w-5 text-primary" />
                            <div>
                                <p className="text-xs text-muted-foreground">Developer</p>
                                <p className="font-medium text-foreground">{game.developer}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
                            <Gamepad2 className="h-5 w-5 text-primary" />
                            <div>
                                <p className="text-xs text-muted-foreground">Publisher</p>
                                <p className="font-medium text-foreground">{game.publisher}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-lg bg-card p-4 ring-1 ring-border">
                            <Monitor className="h-5 w-5 text-primary" />
                            <div>
                                <p className="text-xs text-muted-foreground">Platforms</p>
                                <p className="font-medium text-foreground">{game.platform.join(", ")}</p>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
            </section>

            {/* Full Description */}
            <section className="border-t border-border">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-foreground">About the Game</h2>
                    <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">
                        {game.fullDescription}
                    </p>
                </div>
            </section>

            {/* Screenshots */}
            <section className="border-t border-border bg-card/30">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold text-foreground">Screenshots</h2>
                    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {game.screenshots.map((screenshot, index) => (
                            <div
                                key={index}
                                className="group relative aspect-video overflow-hidden rounded-xl ring-1 ring-border transition-all hover:ring-2 hover:ring-primary/50"
                            >
                                <Image
                                    src={screenshot}
                                    alt={`${game.title} screenshot ${index + 1}`}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Rate This Game */}
            <section className="border-t border-border">
                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="rounded-2xl bg-card p-8 ring-1 ring-border">
                        <div className="flex flex-col items-center text-center">
                            <Users className="h-10 w-10 text-primary" />
                            <h2 className="mt-4 text-2xl font-bold text-foreground">Rate This Game</h2>
                            <p className="mt-2 text-muted-foreground">
                                Share your experience with the community
                            </p>
                            <div className="mt-6">
                                <StarRating rating={0} interactive size="lg" />
                            </div>
                            <button className="mt-6 rounded-full bg-primary px-8 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90">
                                Submit Rating
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Related Games */}
            {relatedGames.length > 0 && (
                <section className="border-t border-border bg-card/30">
                    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                        <h2 className="text-2xl font-bold text-foreground">Related Games</h2>
                        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                            {relatedGames.map((relatedGame) => (
                                <Link
                                    key={relatedGame.id}
                                    href={`/game/${relatedGame.id}`}
                                    className="group flex items-center gap-4 rounded-xl bg-card p-4 ring-1 ring-border transition-all hover:ring-2 hover:ring-primary/50"
                                >
                                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-lg">
                                        <Image
                                            src={relatedGame.coverImage}
                                            alt={relatedGame.title}
                                            fill
                                            className="object-cover"
                                            sizes="64px"
                                        />
                                    </div>
                                    <div className="min-w-0 flex-1">
                                        <h3 className="truncate font-semibold text-card-foreground transition-colors group-hover:text-primary">
                                            {relatedGame.title}
                                        </h3>
                                        <div className="mt-1 flex items-center gap-1.5">
                                            <Star className="h-4 w-4 fill-primary text-primary" />
                                            <span className="text-sm font-medium text-foreground">
                                                {relatedGame.rating.toFixed(1)}
                                            </span>
                                        </div>
                                        <div className="mt-1 flex flex-wrap gap-1">
                                            {relatedGame.genre.slice(0, 2).map((g) => (
                                                <span
                                                    key={g}
                                                    className="text-xs text-muted-foreground"
                                                >
                                                    {g}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            )}
        </div>
    )
}
