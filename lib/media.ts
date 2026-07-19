const UNSPLASH_KEY = process.env.UNSPLASH_ACCESS_KEY;
const PEXELS_KEY = process.env.PEXELS_API_KEY;

type UnsplashResult = {
  urls?: { regular?: string; small?: string };
};

export async function getUnsplashPhoto(query: string): Promise<string | null> {
  if (!UNSPLASH_KEY) return null;
  try {
    const res = await fetch(
      `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape&content_filter=high`,
      {
        headers: { Authorization: `Client-ID ${UNSPLASH_KEY}` },
        next: { revalidate: 60 * 60 * 24 },
      }
    );
    if (!res.ok) return null;
    const data = await res.json();
    const first: UnsplashResult | undefined = data?.results?.[0];
    return first?.urls?.regular ?? first?.urls?.small ?? null;
  } catch {
    return null;
  }
}

/** Fetch several distinct Unsplash photos for one query set (e.g. a gallery). */
export async function getUnsplashPhotos(queries: string[]): Promise<(string | null)[]> {
  return Promise.all(queries.map((q) => getUnsplashPhoto(q)));
}

type PexelsVideoFile = { quality?: string; link?: string };
type PexelsVideo = { video_files?: PexelsVideoFile[]; image?: string };

export async function getPexelsVideo(query: string): Promise<{ video: string | null; poster: string | null }> {
  if (!PEXELS_KEY) return { video: null, poster: null };
  try {
    const res = await fetch(
      `https://api.pexels.com/videos/search?query=${encodeURIComponent(query)}&per_page=1&orientation=landscape`,
      {
        headers: { Authorization: PEXELS_KEY },
        next: { revalidate: 60 * 60 * 24 },
      }
    );
    if (!res.ok) return { video: null, poster: null };
    const data = await res.json();
    const first: PexelsVideo | undefined = data?.videos?.[0];
    const file =
      first?.video_files?.find((f) => f.quality === "sd") ?? first?.video_files?.[0];
    return { video: file?.link ?? null, poster: first?.image ?? null };
  } catch {
    return { video: null, poster: null };
  }
}
