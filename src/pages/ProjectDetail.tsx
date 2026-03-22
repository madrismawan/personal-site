import { useParams, Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <section className="py-16 text-center">
        <h1 className="text-[32px] font-bold text-(--text) opacity-90">
          Project not found
        </h1>
        <Link
          to="/projects"
          className="inline-block mt-6 text-[15px] text-(--text) opacity-70 underline-spaced"
        >
          Back to Projects
        </Link>
      </section>
    );
  }

  const coverImage = project.thumbnail ?? project.images[0];
  const galleryImages = project.images;

  return (
    <section className="py-16">
      <Link
        to="/projects"
        className="inline-flex items-center gap-2 text-[14px] text-(--text) opacity-60 hover:opacity-90 mb-8"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to Projects
      </Link>

      {coverImage && (
        <img
          src={coverImage}
          alt={project.title}
          className="w-full h-56 sm:h-72 object-cover rounded-3xl mb-8"
          draggable={false}
        />
      )}

      {galleryImages.length > 0 && (
        <div className="mb-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {galleryImages.map((image, index) => (
            <img
              key={`${project.slug}-gallery-${index}`}
              src={image}
              alt={`${project.title} screenshot ${index + 1}`}
              className="w-full h-48 object-cover rounded-2xl"
              draggable={false}
            />
          ))}
        </div>
      )}

      <div className="flex items-center gap-3 mb-4">
        <span className="px-3 py-1 rounded-full text-[12px] font-medium text-(--text) opacity-60 border border-(--border)">
          {project.category}
        </span>
        <span className="text-[13px] text-(--text) opacity-45">
          {new Date(project.date).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })}
        </span>
      </div>

      <h1 className="text-[28px] sm:text-[36px] font-bold text-(--text) opacity-90 leading-tight">
        {project.title}
      </h1>

      <p className="text-[17px] font-normal text-(--text) opacity-70 mt-4 leading-relaxed">
        {project.description}
      </p>

      <div className="mt-8 space-y-4">
        {project.content.split("\n\n").map((paragraph, i) => (
          <p
            key={i}
            className="text-[15px] font-normal text-(--text) opacity-70 leading-relaxed"
          >
            {paragraph}
          </p>
        ))}
      </div>

      {project.techStack && project.techStack.length > 0 && (
        <div className="mt-8">
          <h2 className="text-[16px] font-semibold text-(--text) opacity-85 mb-3">
            Tech Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={`${project.slug}-tech-${tech}`}
                className="px-3 py-1 rounded-full text-[12px] text-(--text) opacity-70 border border-(--border)"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      )}

      {project.highlights && project.highlights.length > 0 && (
        <div className="mt-8">
          <h2 className="text-[16px] font-semibold text-(--text) opacity-85 mb-3">
            Highlights
          </h2>
          <ul className="space-y-2 list-disc pl-5 marker:text-(--text) marker:opacity-60">
            {project.highlights.map((highlight) => (
              <li
                key={`${project.slug}-highlight-${highlight}`}
                className="text-[15px] text-(--text) opacity-70 leading-relaxed"
              >
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      )}

      {project.href && project.href !== "#" && (
        <a
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-8 px-5 py-2.5 rounded-full text-[14px] font-normal text-(--text) opacity-80 border border-(--border) hover:border-(--border-hover) hover:opacity-100"
        >
          Visit Project
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
            <polyline points="15 3 21 3 21 9" />
            <line x1="10" y1="14" x2="21" y2="3" />
          </svg>
        </a>
      )}
    </section>
  );
}
