
export async function getFavorites() {
  const response = await fetch("/api/favorites");

  if (!response.ok) {
    return [];
  }

  const data = await response.json();
  return data.favorites;
}


export async function removeFavorite(productId: string) {
  const response = await fetch("/api/favorites", {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    console.error("Failed to remove favorite:", error);
    return false;
  }

  return true;
}


export async function addFavorite(productId: string) {
  const response = await fetch("/api/favorites", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      productId,
    }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    console.error("Failed to add favorite:", error);
    return false;
  }

  return true;
}

export async function isFavorite(productId: string) {
  const response = await fetch(`/api/favorites/check?productId=${productId}`);

  if (!response.ok) {
    return false;
  }

  const data = await response.json();

  return data.isFavorite;
}
