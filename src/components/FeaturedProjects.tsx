import { projects } from "../data/projects";

export default function FeaturedProjects() {
  const featuredProjects = projects.slice(0, 4);

  return (
    <section className="py-16 sm:py-12">
      <div className="flex items-center justify-between">
        <p className="text-[17px] font-normal text-(--text) font-['Space_Grotesk'] uppercase opacity-50 tracking-widest">
          Featured Works
        </p>
      </div>
      <div className="mt-4">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project) => {
            const coverImage = project.thumbnail ?? project.images[0];

            return (
            <a
              key={project.slug}
              href={project.href}
              target={project.href !== "#" ? "_blank" : undefined}
              rel={project.href !== "#" ? "noopener noreferrer" : undefined}
            >
              <div className="bg-transparent border border-(--border) hover:border-(--border-hover) rounded-3xl">
                {coverImage && (
                  <img
                    src={coverImage}
                    alt={project.title}
                    className="w-full h-48 object-cover rounded-3xl rounded-bl-none rounded-br-none card-image-gradient"
                    draggable={false}
                  />
                )}
                <div className="p-4">
                  <p className="text-[15px] font-normal text-(--text) uppercase tracking-widest opacity-60">
                    {project.category}
                  </p>
                  <h3 className="text-[17px] font-normal text-(--text) mt-2 opacity-80">
                    {project.title}
                  </h3>
                  <p className="text-[15px] font-normal text-(--text) mt-2 opacity-60 line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </div>
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
