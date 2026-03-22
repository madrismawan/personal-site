import { useEffect, useState } from "react";
import type { GitHubRepo } from "../types";

const USERNAME = "madrismawan";

export function useGitHubRepos() {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchRepos() {
      try {
        const resp = await fetch(
          `https://api.github.com/users/${USERNAME}/repos?per_page=100`,
        );
        const data: GitHubRepo[] = await resp.json();

        const filtered = data
          .filter((repo) => repo.stargazers_count > 2)
          .sort((a, b) => b.stargazers_count - a.stargazers_count)
          .slice(0, 6);

        setRepos(filtered);
      } catch (err) {
        console.error("Failed to fetch GitHub repos:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchRepos();
  }, []);

  return { repos, loading };
}
