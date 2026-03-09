"use client";

import { useState } from "react";

const FiltersClient = () => {

    const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

    const genres = Array.from(new Set(games.map((g) => g.genre)));

    const filtered = games.filter((g) => {
        const matchesSearch = g.title.toLowerCase().includes(search.toLowerCase());
        const matchesGenre = !selectedGenre || g.genre === selectedGenre;
        return matchesSearch && matchesGenre;
    });


    return (
        <div>FiltersClient</div>
    )
}

export default FiltersClient