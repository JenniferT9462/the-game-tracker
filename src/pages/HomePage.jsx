import { useState, useEffect } from "react";
import { getGames, deleteGame } from "../services/gamesServices";
import GameCard from "../components/GameCard";

export default function HomePage() {
    const [games, setGames] = useState([]);
    useEffect(() => {
      loadGames();
    }, []);
    const loadGames = async () => {
      const data = await getGames();
      setGames(data);
    };
    const handleDelete = async (id) => {
      await deleteGame(id);
      setGames(games.filter((game) => game.id !== id));
    };
  return (
    <div className="game-list">
      <h1>My Games</h1>
      {games.length > 0 ? (
        games.map((game) => (
          <GameCard key={game.id} game={game} onDelete={handleDelete} />
        ))
      ) : (
        <p>No games found. Try adding one!</p>
      )}
    </div>
  );
}
