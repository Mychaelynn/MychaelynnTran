// api/last-played.js
const TOKEN_ENDPOINT = "https://accounts.spotify.com/api/token";
const NOW_PLAYING_ENDPOINT =
  "https://api.spotify.com/v1/me/player/currently-playing";
const RECENTLY_PLAYED_ENDPOINT =
  "https://api.spotify.com/v1/me/player/recently-played?limit=1";

async function getAccessToken() {
  const clientId = process.env.SPOTIFY_CLIENT_ID;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
  const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error("Missing Spotify environment variables");
  }

  const basic = Buffer.from(`${clientId}:${clientSecret}`).toString("base64");

  const res = await fetch(TOKEN_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Basic ${basic}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Failed to refresh token: ${res.status} ${errText}`);
  }

  return res.json();
}

export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET,OPTIONS");
  if (req.method === "OPTIONS") return res.status(200).end();

  try {
    const { access_token } = await getAccessToken();

    // 1. Check currently playing track first
    const nowRes = await fetch(NOW_PLAYING_ENDPOINT, {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    if (nowRes.status === 200) {
      const data = await nowRes.json();
      if (data?.item) {
        const track = data.item;
        res.setHeader("Cache-Control", "s-maxage=15, stale-while-revalidate=30");
        return res.status(200).json({
          title: track.name || "Unknown Track",
          artist:
            track.artists?.map((a) => a.name).join(", ") || "Unknown Artist",
          albumArt: track.album?.images?.[0]?.url || "",
          url: track.external_urls?.spotify || "https://open.spotify.com/",
          isPlaying: Boolean(data.is_playing),
        });
      }
    }

    // 2. Fallback to most recently played track
    const recentRes = await fetch(RECENTLY_PLAYED_ENDPOINT, {
      headers: { Authorization: `Bearer ${access_token}` },
    });

    if (recentRes.status === 200) {
      const data = await recentRes.json();
      const track = data?.items?.[0]?.track;
      if (track) {
        res.setHeader("Cache-Control", "s-maxage=30, stale-while-revalidate=60");
        return res.status(200).json({
          title: track.name || "Unknown Track",
          artist:
            track.artists?.map((a) => a.name).join(", ") || "Unknown Artist",
          albumArt: track.album?.images?.[0]?.url || "",
          url: track.external_urls?.spotify || "https://open.spotify.com/",
          isPlaying: false,
        });
      }
    }

    return res.status(200).json({
      title: "Nothing played yet",
      artist: "Spotify",
      albumArt: "",
      url: "https://open.spotify.com/",
      isPlaying: false,
    });
  } catch (err) {
    console.error("Spotify proxy error:", err);
    return res.status(500).json({ error: "Failed to fetch Spotify track" });
  }
}