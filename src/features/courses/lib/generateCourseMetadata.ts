import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://upgradecp.com";

/**
 * Fetches minimal course data for generateMetadata() on server.
 * Avoids using TanStack Query (server-only fetch).
 */
async function fetchCourseForMeta(slug: string) {
  try {
    const res = await fetch(`${BASE_URL}/courses/${slug}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    return json?.data ?? null;
  } catch {
    return null;
  }
}

export async function generateCourseMetadata(
  slug: string,
  format?: string
): Promise<Metadata> {
  const course = await fetchCourseForMeta(slug);

  if (!course) {
    return {
      title: "Course | Upgrade",
      description: "Explore professional courses on Upgrade platform.",
    };
  }

  const title = format
    ? `${course.name} (${format}) | Upgrade`
    : `${course.name} | Upgrade`;

  const description =
    course.short_description ||
    `Learn ${course.name} with expert instructors on Upgrade.`;

  const imageUrl = course.cover;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "article",
      url: `${SITE_URL}/courses/${slug}${format ? `/${format}` : ""}`,
      images: imageUrl
        ? [
            {
              url: imageUrl,
              width: 1200,
              height: 630,
              alt: course.name,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: imageUrl ? [imageUrl] : [],
    },
  };
}
