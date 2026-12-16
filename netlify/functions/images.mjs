// Google image suggestions for KontraktorKu.
// Proxies Serper's Google Images API so the API key stays server-side
// in the Netlify environment variable SERPER_API_KEY.
export default async (req) => {
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") || "").trim().slice(0, 120);

  const json = (body, status = 200) =>
    new Response(JSON.stringify(body), {
      status,
      headers: {
        "content-type": "application/json; charset=utf-8",
        "cache-control": "public, max-age=86400",
      },
    });

  if (q.length < 3) return json({ images: [] });

  const key = process.env.SERPER_API_KEY;
  if (!key) return json({ images: [], configured: false });

  try {
    const res = await fetch("https://google.serper.dev/images", {
      method: "POST",
      headers: {
        "X-API-KEY": key,
        "content-type": "application/json",
      },
      body: JSON.stringify({ q, gl: "id", hl: "id", num: 20 }),
    });

    if (!res.ok) return json({ images: [], configured: true }, 200);

    const data = await res.json();
    const images = (data.images || [])
      .map((item) => ({
        title: item.title || "",
        imageUrl: item.imageUrl || "",
        thumbnailUrl: item.thumbnailUrl || item.imageUrl || "",
        source: item.source || "",
        link: item.link || "",
      }))
      .filter((item) => item.imageUrl || item.thumbnailUrl)
      .slice(0, 20);

    return json({ images, configured: true });
  } catch {
    return json({ images: [], configured: true }, 200);
  }
};

export const config = { path: "/api/images" };
