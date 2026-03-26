export default function GameCard({ game, onDelete }) {
    return (
      <div className="w-full max-w-md space-y-6 rounded-xl bg-gray-800 p-8 shadow-2xl">
        <h3 className="mb-2 text-lg font-semibold text-gray-300">
          Title: {game.title}
        </h3>
        <p className="mb-2 text-lg font-semibold text-gray-300">
          Genre: {game.genre}
        </p>
        <p className="mb-2 text-lg font-semibold text-gray-300">
          Rating {game.rating}
        </p>
        <button
          onClick={() => onDelete(game.id)}
          className="bg-red-800 p-1 text-white hover:bg-red-400 hover:text-red-900"
        >
          Delete
        </button>
      </div>
    );
}

