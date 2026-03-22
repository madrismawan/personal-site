import { Link } from "react-router-dom";
import BlogPostsGrid from "../components/BlogPostsGrid";
import Hero from "../components/Hero";
import WorkExperience from "../components/WorkExperience";
import { projects } from "../data/projects";

const recentProjects = projects.slice(0, 2);

export default function Home() {
  return (
    <>
      <div className="h-[calc(100vh-128px)] flex flex-col">
        <Hero />
      </div>
      <WorkExperience />

      {/* Featured Projects — 2 only */}
      <section id="featured-projects" className="py-12">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-normal text-(--text) font-['Space_Grotesk'] uppercase opacity-50 tracking-widest">
            Featured Works
          </p>
          <Link
            to="/projects"
            className="text-[14px] text-(--text) opacity-60 hover:opacity-90 underline-spaced"
          >
            Show more
          </Link>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
          {recentProjects.length > 0 ? (
            recentProjects.map((project) => {
              const coverImage = project.thumbnail ?? project.images[0];

              return (
              <Link key={project.slug} to={`/projects/${project.slug}`}>
                <div className="bg-transparent border border-(--border) hover:border-(--border-hover) rounded-3xl overflow-hidden">
                  {coverImage ? (
                    <img
                      src={coverImage}
                      alt={project.title}
                      className="w-full h-48 object-cover card-image-gradient"
                      draggable={false}
                    />
                  ) : (
                    <div className="w-full h-48 bg-(--secondary-bg) flex items-center justify-center">
                      <span className="text-[14px] text-(--text) opacity-30">
                        No preview
                      </span>
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-[13px] font-normal text-(--text) uppercase tracking-widest opacity-50">
                      {project.category}
                    </p>
                    <h3 className="text-[17px] font-medium text-(--text) mt-2 opacity-85">
                      {project.title}
                    </h3>
                    <p className="text-[15px] font-normal text-(--text) mt-2 opacity-60 line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </div>
              </Link>
            );
            })
          ) : (
            <div className="md:col-span-2 bg-transparent border border-(--border) rounded-3xl p-8 flex items-center justify-center">
              <p className="text-[15px] font-normal text-(--text) opacity-60">
                No project
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Recent Blog Posts — 2 only */}
      <section className="py-12">
        <div className="flex items-center justify-between">
          <p className="text-[17px] font-normal text-(--text) font-['Space_Grotesk'] uppercase opacity-50 tracking-widest">
            Recent Posts
          </p>
          <Link
            to="/blog"
            className="text-[14px] text-(--text) opacity-60 hover:opacity-90 underline-spaced"
          >
            Show more
          </Link>
        </div>
        <BlogPostsGrid count={2} />
      </section>
    </>
  );
}
