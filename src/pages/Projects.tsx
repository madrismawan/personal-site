import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section className="py-16">
      <h1 className="text-[32px] sm:text-[48px] font-bold text-(--text) opacity-90 leading-tight">
        Projects
      </h1>
      <p className="text-[17px] font-normal text-(--text) opacity-70 mt-6 max-w-2xl leading-relaxed">
        A collection of projects I've worked on — from web apps and services to
        UI design explorations.
      </p>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => {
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
        })}
      </div>
    </section>
  );
}
