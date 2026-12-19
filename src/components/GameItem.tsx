import {type Game} from "../games"

type GameItemProps = {
    game: Game
};

export function GameItem( {game}: GameItemProps ) {
    return (
        <li><a href={game.url} target="_blank">{game.title}</a></li>
    )
}