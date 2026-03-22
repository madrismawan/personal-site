import { useMediumPosts } from "../hooks/useMediumPosts";

type BlogPostsGridProps = {
  count?: number;
  showYear?: boolean;
};

export default function BlogPostsGrid({ count, showYear = false }: BlogPostsGridProps) {
  const { posts: mediumPosts } = useMediumPosts();
  const visiblePosts = typeof count === "number" ? mediumPosts.slice(0, count) : mediumPosts;

  return (
    <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
      {visiblePosts.length > 0 ? (
        visiblePosts.map((post) => (
          <a
            key={post.slug}
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="bg-transparent border border-(--border) hover:border-(--border-hover) rounded-3xl overflow-hidden">
              {post.thumbnail ? (
                <img
                  src={post.thumbnail}
                  alt={post.title}
                  className="w-full h-48 object-cover card-image-gradient"
                  draggable={false}
                />
              ) : (
                <div className="w-full h-48 bg-(--secondary-bg) flex items-center justify-center">
                  <span className="text-[14px] text-(--text) opacity-30">No preview</span>
                </div>
              )}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  {post.categories.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="text-[12px] text-(--text) opacity-45 uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                  <span className="text-[12px] text-(--text) opacity-35">
                    {"\u00b7 "}
                    {new Date(post.pubDate).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      ...(showYear ? { year: "numeric" } : {}),
                    })}
                  </span>
                </div>
                <h3 className="text-[17px] font-medium text-(--text) opacity-85">{post.title}</h3>
                <p className="text-[15px] font-normal text-(--text) mt-2 opacity-60 line-clamp-2">
                  {post.excerpt}
                </p>
              </div>
            </div>
          </a>
        ))
      ) : (
        <div className="md:col-span-2 bg-transparent border border-(--border) rounded-3xl p-8 flex items-center justify-center">
          <p className="text-[15px] font-normal text-(--text) opacity-60">No post</p>
        </div>
      )}
    </div>
  );
}
