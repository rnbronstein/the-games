export const categories = {
	nyt: { title: 'NYT Games' },
	logic: { title: 'Logic Games' },
	wordle_variants: { title: 'Wordle Variants' },
	words_premium: { title: 'Word Games (Premium)' },
	words_other: { title: 'Other Word Games' },
	movie: { title: 'Movie Games' },
	music: { title: 'Music Games' },
	food: { title: 'Food Games' },
	trivia: { title: 'Trivia Games' }
} as const

type CategorySlug = keyof typeof categories;

export type Game = {
	category: CategorySlug,
	slug: string,
    title: string,
    url: string,
    rating?: number,
	tags?: string[]
};

export const games: Game[] = [
	// Logic Games
	{ category: 'logic', slug: 'battleship_solitaire', title: 'Battleship Solitaire', url: 'https://lukerissacher.com/battleships', rating: 0 },
	{ category: 'logic', slug: 'train_tracks', title: 'Train Tracks Puzzle', url: 'https://puzzlemadness.co.uk/traintracks/medium', rating: 0 },
	{ category: 'logic', slug: 'picross', title: 'Picross', url: 'https://liouh.com/picross/', rating: 0 },
	{ category: 'logic', slug: 'clues_by_sam', title: 'Clues By Sam', url: 'https://cluesbysam.com/', rating: 3 },

	// NYT Games
	{ category: 'nyt', slug: 'crossword', title: 'The Crossword', url: 'https://www.nytimes.com/crosswords', rating: 0 },
	{ category: 'nyt', slug: 'connections', title: 'Connections', url: 'https://www.nytimes.com/games/connections', rating: 0 },
	{ category: 'nyt', slug: 'strands', title: 'Strands', url: 'https://www.nytimes.com/games/strands', rating: 0 },
	{ category: 'nyt', slug: 'wordle', title: 'Wordle', url: 'https://www.nytimes.com/games/wordle/index.html', rating: 0 },
	{ category: 'nyt', slug: 'flashback', title: 'Flashback', url: 'https://www.nytimes.com/spotlight/flashback', rating: 0 },

	// Wordle Variants
	{ category: 'wordle_variants', slug: 'thirdle', title: 'Thirdle', url: 'https://thirdle.org/', rating: 0 },
	{ category: 'wordle_variants', slug: 'quordle', title: 'Quordle', url: 'https://www.quordle.com/#/', rating: 0 },
	{ category: 'wordle_variants', slug: 'octordle', title: 'Octordle', url: 'https://www.britannica.com/games/octordle/daily', rating: 0 },
	{ category: 'wordle_variants', slug: 'dont_wordle', title: "Don't Wordle", url: 'https://dontwordle.com/', rating: 1 },

	// Word Games (Premium)
	{ category: 'words_premium', slug: 'catalogues', title: 'Catalogues', url: 'https://www.newyorker.com/puzzles-and-games-dept/catalogues', rating: 1 },
	{ category: 'words_premium', slug: 'minute_cryptic', title: 'Minute Cryptic', url: 'https://www.minutecryptic.com/', rating: 3 },
	{ category: 'words_premium', slug: 'parseword', title: 'Parseword', url: 'https://www.parseword.com/', rating: 1 },
	{ category: 'words_premium', slug: 'bracket_city', title: 'Bracket City', url: 'https://www.theatlantic.com/games/bracket-city/', rating: 0 },
	{ category: 'words_premium', slug: 'tagline', title: 'Tagline', url: 'https://www.merriam-webster.com/games/tagline', rating: 0 },
	{ category: 'words_premium', slug: 'bridge_bride', title: 'Bridge Bride', url: 'https://bridgebri.de/', rating: 0 },

	// Word Games (Continued)
	{ category: 'words_other', slug: 'waffle', title: 'Waffle', url: 'https://wafflegame.net/daily', rating: 0 },
	{ category: 'words_other', slug: 'semantle', title: 'Semantle', url: 'https://semantle.com/', rating: 0 },
	{ category: 'words_other', slug: 'redactle', title: 'Redactle', url: 'https://redactle.net/', rating: 0 },
	{ category: 'words_other', slug: 'betweenle', title: 'Betweenle', url: 'https://betweenle.com/', rating: 1 },
	{ category: 'words_other', slug: 'shrinkle', title: 'Shrinkle', url: 'https://www.shrinkle.org/', rating: 1 },
	{ category: 'words_other', slug: 'flipple', title: 'Flipple', url: 'https://flipple.clevergoat.com/', rating: 0 },
	{ category: 'words_other', slug: 'cyphr', title: 'Cyphr', url: 'https://cyphrgame.com/', rating: 0 },
	{ category: 'words_other', slug: 'traindle', title: 'Traindle', url: 'https://www.traindle.io/', rating: 1 },
	{ category: 'words_other', slug: 'quartiles', title: 'Quartiles', url: 'https://www.quartilesgame.org/', rating: 0 },

	// Movie Games
	{ category: 'movie', slug: 'faces', title: 'Faces', url: 'https://faces.wtf/', rating: 0 },
	{ category: 'movie', slug: 'framed', title: 'Framed', url: 'https://framed.wtf/', rating: 1 },
	{ category: 'movie', slug: 'episode', title: 'Episode', url: 'https://episode.wtf/', rating: 0 },
	{ category: 'movie', slug: 'movie_grid', title: 'Movie Grid', url: 'https://moviegrid.io/', rating: 0 },
	{ category: 'movie', slug: 'box_office_game', title: 'Box Office Game', url: 'https://boxofficega.me/', rating: 1 },
	{ category: 'movie', slug: 'daily_burgle', title: 'The Daily Burgle', url: 'https://www.thedailyburgle.app/', rating: 0 },

	// Music Games
	{ category: 'music', slug: 'bandle', title: 'Bandle', url: 'https://bandle.app/', rating: 1 },
	{ category: 'music', slug: 'spotle', title: 'Spotle', url: 'https://spotle.io/', rating: 0 },
	{ category: 'music', slug: 'songless', title: 'Songless', url: 'https://lessgames.com/songless', rating: 0 },

	// Food Games
	{ category: 'food', slug: 'scrandle', title: 'Scrandle', url: 'https://scrandle.com/', rating: 0 },
	{ category: 'food', slug: 'foodguessr', title: 'FoodGuessr', url: 'https://www.foodguessr.com/', rating: 1 },
	{ category: 'food', slug: 'costcodle', title: 'Costcodle', url: 'https://costcodle.com/', rating: 0 },

	// Trivia Games
	{ category: 'trivia', slug: 'tightrope', title: 'Tightrope', url: 'https://www.britannica.com/quiz/tightrope', rating: 0 },
	{ category: 'trivia', slug: 'more_less', title: 'More/less', url: 'https://lessgames.com/moreless', rating: 0 },
	{ category: 'trivia', slug: 'thrice', title: 'Thrice', url: 'https://thrice.geekswhodrink.com/', rating: 0 },
	{ category: 'trivia', slug: 'krillion', title: 'Krillion', url: 'https://krillion.io/', rating: 0 },
];