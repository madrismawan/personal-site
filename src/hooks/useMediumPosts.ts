import { useEffect, useState } from "react";
import type { MediumPost } from "../types";

const MEDIUM_USERNAME = "maderismawan";
const RSS_TO_JSON_URL = `https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@${MEDIUM_USERNAME}`;

function stripHtml(html: string) {
  if (typeof window === "undefined") return html;

  const parser = new DOMParser();
  const doc = parser.parseFromString(html, "text/html");
  return doc.body.textContent?.replace(/\s+/g, " ").trim() ?? "";
}

function createSlug(link: string, title: string) {
  const fromLink = link.split("/").filter(Boolean).pop();
  if (fromLink) return fromLink;

  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function extractThumbnail(html: string) {
  const match = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return match?.[1];
}

export function useMediumPosts() {
  const [posts, setPosts] = useState<MediumPost[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMediumPosts = async () => {
    try {
      const resp = await fetch(`${RSS_TO_JSON_URL}&t=${Date.now()}`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      const data = await resp.json();
      const parsedPosts = data.items.map((item: MediumPost) => {
        const excerptSource = stripHtml(item.description || item.content || item.title);
        const thumbnail = extractThumbnail(item.content);

        return {
          slug: createSlug(item.link, item.title),
          title: item.title,
          link: item.link,
          pubDate: item.pubDate,
          categories: item.categories || [],
          thumbnail,
          excerpt:
            excerptSource.slice(0, 160).trim() +
            (excerptSource.length > 160 ? "..." : ""),
          content: stripHtml(item.content),
        } satisfies MediumPost;
      });

      setPosts(parsedPosts);
    } catch (error) {
      console.error("Failed to fetch Medium posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMediumPosts();

    const intervalId = setInterval(fetchMediumPosts, 1800000);

    return () => clearInterval(intervalId);
  }, []);

  return { posts, loading };
}