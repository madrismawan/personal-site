export interface SpotifyData {
  track_id: string;
  song: string;
  artist: string;
  album_art_url: string;
  timestamps: {
    start: number;
    end: number;
  };
}

export interface LanyardActivity {
  name: string;
  state?: string;
  details?: string;
  application_id?: string;
  assets?: {
    large_image?: string;
    small_image?: string;
    large_text?: string;
    small_text?: string;
  };
}

export interface LanyardData {
  discord_status: string;
  activities: LanyardActivity[];
  listening_to_spotify: boolean;
  spotify: SpotifyData | null;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  stargazers_count: number;
  language: string | null;
}

export interface MediumPost {
  slug: string;
  title: string;
  link: string;
  pubDate: string;
  categories: string[];
  description?: string;
  thumbnail?: string;
  excerpt: string;
  content: string;
}
