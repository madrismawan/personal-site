import BlogPostsGrid from "../components/BlogPostsGrid";

export default function Blog() {
  return (
    <section className="py-16">
      <h1 className="text-[32px] sm:text-[48px] font-bold text-(--text) opacity-90 leading-tight">
        Blog
      </h1>
      <p className="text-[17px] font-normal text-(--text) opacity-70 mt-6 max-w-2xl leading-relaxed">
        Thoughts, ideas, and notes on web development and design.
      </p>

      <div className="mt-12">
        <BlogPostsGrid showYear />
      </div>
    </section>
  );
}
