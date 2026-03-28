// rest/v1/games?select=*

const base_url = import.meta.env.VITE_SUPABASE_BASE_URL;
const apiKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export async function getGames() {
    const response = await fetch(`${base_url}/rest/v1/games?select=*`, {
        method: 'GET',
        headers: {
            "Content-Type": "application/json",
            "apikey": apiKey
        }
    });
    const data = await response.json();
    console.log(data);
    return data;
}

export async function addGame(gameData) {
    const response = await fetch(`${base_url}/rest/v1/games`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
         apikey: apiKey,
      },
      body: JSON.stringify(gameData)
    });
    if (!response.ok) throw new Error("Failed to create game");
    if (!response.ok) throw new Error("Fetch failed");

    
    if (
      response.status === 204 ||
      response.headers.get("content-length") === "0"
    ) {
      return null;
    }
    return await response.json();
}

export async function deleteGame(gameId) {
    const response = await fetch(`${base_url}/rest/v1/games?id=eq.${gameId}`, {
        method: 'DELETE',
        headers: {
            "Content-Type": "application/json",
             apikey: apiKey,
        }
    });
    if (!response.ok) throw new Error("Failed to delete game");
    return true;
}



