import { GameItem } from "./GameItem"
import { games } from "../games"
import { type Game } from "../games"

type CategoryProps = {
    slug: string,
    title: string,
}

export function CategoryItem( {slug, title}: CategoryProps ) {
    return (
        <section>
            <h2 className="category-title">{title}</h2>
            <ul>
                {getGames(slug).map((game) => (
                    <GameItem key={game.title} game={game} />
                ))}
            </ul>
        </section>
    )
}

function getGames(categorySlug: string): Game[] {
    return games.filter(g => g.category === categorySlug);
}