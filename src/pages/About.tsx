export default function About() {
  const techStacks = [
    {
      category: "Backend",
      items: "Golang (Gin), Java Spring Boot, NestJS, Laravel",
    },
    {
      category: "Frontend",
      items: "Vue.js, Svelte, Next.js",
    },
    {
      category: "Languages",
      items: "TypeScript, JavaScript, Go, Java, PHP",
    },
    {
      category: "Database & Cache",
      items: "MySQL, PostgreSQL, MongoDB, Redis",
    },
    {
      category: "Architecture",
      items: "Microservices, Multi-tenant Systems, REST API Design",
    },
    {
      category: "Tools",
      items: "Docker, AWS, Git, CI/CD, Scrum, Agile Methodologies",
    },
  ];
  const yearsOfExperience = new Date().getFullYear() - 2022;

  return (
    <section className="py-12 sm:py-16">
      <p className="inline-flex items-center rounded-full border border-(--border) bg-(--surface) px-4 py-1 text-[12px] sm:text-[13px] font-medium tracking-wide text-(--text) opacity-75">
        Software Engineer Profile
      </p>

      <h1 className="mt-5 text-[34px] sm:text-[52px] font-bold text-(--text) opacity-95 leading-[1.1]">
        About Me
      </h1>

      <p className="mt-5 text-[16px] sm:text-[18px] font-normal text-(--text) opacity-75 max-w-3xl leading-relaxed">
        I’m Rismawan, a Software Engineer with {yearsOfExperience} years of experience, passionate about building scalable and efficient systems. I have worked across multiple industries, including reservation, point of sale, fleet management, warehouse, human resource, and purchasing systems.
      </p>

      <div className="mt-10 sm:mt-12 space-y-6">
        <div className="rounded-2xl border border-(--border) bg-(--surface)/60 p-6 sm:p-7 shadow-[0_6px_20px_rgba(0,0,0,0.04)] backdrop-blur-sm">
          <h2 className="text-[22px] font-semibold text-(--text) opacity-95">
            What I Do
          </h2>

          <div className="mt-3 space-y-3">
            <p className="text-[15px] sm:text-[16px] font-normal text-(--text) opacity-75 leading-relaxed">
              I have contributed to improving internal systems by fixing critical bugs and enhancing overall system reliability. I successfully migrated manual attendance processes into a digital system, helping streamline operations and improve data accuracy.
              <br/><br/>
              I also played a role in reducing paper usage by digitizing invoice processes, which improved efficiency and supported more sustainable operations. Through report system optimization, I helped reduce operational resource usage by up to 40%.
              <br/><br/>
              Additionally, I was involved in migrating a monolithic system into a microservices architecture to improve scalability and resolve system limitations. I have also contributed to building a multi-tenant product designed to be offered as a SaaS solution.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-(--border) bg-(--surface)/60 p-6 sm:p-7 shadow-[0_6px_20px_rgba(0,0,0,0.04)] backdrop-blur-sm">
          <h2 className="text-[22px] font-semibold text-(--text) opacity-95">
            Tech Stack
          </h2>

          <div className="mt-4 flex flex-wrap justify-center gap-3 sm:gap-4">
            {techStacks.map((stack) => (
              <div
                key={stack.category}
                className="w-full sm:w-[calc(50%-0.5rem)] rounded-xl border border-(--border) bg-(--background)/70 px-4 py-4"
              >
                <h3 className="text-[14px] font-semibold uppercase tracking-wide text-(--text) opacity-80">
                  {stack.category}
                </h3>
                <p className="mt-2 text-[14px] sm:text-[15px] leading-relaxed text-(--text) opacity-70">
                  {stack.items}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
