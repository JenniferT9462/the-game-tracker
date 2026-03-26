import { GameForm } from "../components/GameForm";
import { useNavigate } from "react-router-dom";
import { addGame } from "../services/gamesServices";

export default function AddGamePage() {
  const navigate = useNavigate();

  const handleAddGame = async (newGame) => {
    try {
      await addGame(newGame);
      navigate("/");
    } catch (error) {
      console.error("Error saving game:", error);
      alert("Failed to save game. Check your Supabase connection!");
    }
  }
  return (
    <div className="flex min-h-screen items-center justify-center">
      <GameForm onSubmit={handleAddGame}/>
    </div>
  );
}
