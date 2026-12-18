import "server-only";

export const IG_URL = "https://www.instagram.com/telesto.motors";

export type InstagramPost = {
  src: string;
  alt: string;
  href: string;
  caption?: string;
  likeCount?: number;
  commentsCount?: number;
  isAlbum?: boolean;
};

export type InstagramProfile = {
  username?: string;
  profilePictureUrl?: string;
  followersCount?: number;
  followsCount?: number;
};

// Hoeveel posts we tonen (Behold gratis tier levert er t/m 6 in de JSON-feed).
const LIMIT = 6;

// Behold verversen we hoogstens elke 6 uur, gedeeld over alle bezoekers.
// Dat houdt het gratis maandbudget van 1.200 "views" ruim binnen bereik,
// ongeacht hoeveel mensen de site openen.
const REVALIDATE_SECONDS = 6 * 60 * 60;

// Eerste regel van het onderschrift, zonder hashtags, als beeldbeschrijving.
function captionToAlt(caption?: string): string {
  if (!caption) return "Telesto Motors";
  const firstLine = caption
    .split("\n")[0]
    .replace(/#[^\s]+/g, "")
    .trim();
  return firstLine ? firstLine.slice(0, 120) : "Telesto Motors";
}

type BeholdSize = { mediaUrl: string; width: number; height: number };

type BeholdPost = {
  permalink?: string;
  prunedCaption?: string;
  caption?: string;
  altText?: string;
  likeCount?: number;
  commentsCount?: number;
  mediaType?: string;
  sizes?: { large?: BeholdSize; medium?: BeholdSize; small?: BeholdSize };
};

type BeholdFeed = InstagramProfile & { posts?: BeholdPost[] };

/**
 * Leest de Behold JSON-feed. Geeft `null` terug bij elke fout of als de
 * feed-URL niet is geconfigureerd, zodat de aanroeper op de lokale
 * fallback-afbeeldingen kan terugvallen.
 */
export async function getInstagramFeed(): Promise<{ posts: InstagramPost[]; profile: InstagramProfile } | null> {
  const feedUrl = process.env.BEHOLD_FEED_URL;
  if (!feedUrl) return null;

  try {
    const res = await fetch(feedUrl, {
      next: { revalidate: REVALIDATE_SECONDS, tags: ["instagram"] },
    });
    if (!res.ok) return null;

    const data: BeholdFeed = await res.json();
    const { username, profilePictureUrl, followersCount, followsCount } = data;
    const posts = (data.posts ?? [])
      .slice(0, LIMIT)
      .map((p): InstagramPost | null => {
        const src = p.sizes?.large?.mediaUrl ?? p.sizes?.medium?.mediaUrl;
        if (!src) return null;
        const caption = (p.prunedCaption ?? p.caption)?.trim();
        return {
          src,
          href: p.permalink?.startsWith("https://www.instagram.com/") ? p.permalink : IG_URL,
          alt: p.altText?.trim() || captionToAlt(caption),
          caption,
          likeCount: p.likeCount,
          commentsCount: p.commentsCount,
          isAlbum: p.mediaType === "CAROUSEL_ALBUM",
        };
      })
      .filter((p): p is InstagramPost => p !== null);

    return { posts, profile: { username, profilePictureUrl, followersCount, followsCount } };
  } catch {
    return null;
  }
}
