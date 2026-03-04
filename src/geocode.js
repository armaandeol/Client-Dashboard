const CACHE_KEY = "geocode-cache";

function loadCache() {
  try {
    return JSON.parse(localStorage.getItem(CACHE_KEY) || "{}");
  } catch {
    return {};
  }
}

function saveCache(cache) {
  localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function geocodeClients(clients) {
  const cache = loadCache();
  const results = [];

  for (const client of clients) {
    const city = client.city?.trim();
    const country = client.country?.trim();
    if (!city && !country) {
      results.push({ ...client, lat: null, lng: null });
      continue;
    }

    const key = `${city},${country}`.toLowerCase();

    if (cache[key]) {
      results.push({ ...client, lat: cache[key].lat, lng: cache[key].lng });
      continue;
    }

    try {
      const q = encodeURIComponent([city, country].filter(Boolean).join(", "));
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${q}&limit=1`,
        { headers: { "User-Agent": "ClientDashboard/1.0" } },
      );
      const data = await res.json();
      if (data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lng = parseFloat(data[0].lon);
        cache[key] = { lat, lng };
        results.push({ ...client, lat, lng });
      } else {
        results.push({ ...client, lat: null, lng: null });
      }
      // Nominatim rate limit: 1 request per second
      await delay(1100);
    } catch {
      results.push({ ...client, lat: null, lng: null });
    }
  }

  saveCache(cache);
  return results;
}
