export async function parseSmartSearch(query) {
  const response = await fetch("/api/smartSearch", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query }),
  });
  return response.json();
}
