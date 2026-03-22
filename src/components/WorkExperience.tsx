interface WorkItem {
  company: string;
  role: string;
  period: string;
  url: string;
  image: string;
}

const experiences: WorkItem[] = [
  {
    company: "PT Dimata Sora Jayate",
    role: "Backend Developer",
    period: "2021",
    url: "https://www.dimata.com/",
    image: "/images/company/dimata.jpeg",
  },
  {
    company: "Freelance Software Engineer",
    role: "Independent Projects",
    period: "2023 - present",
    url: "https://maderismawan.com",
    image: "/images/company/freelance.png",
  },
  {
    company: "Jangkar Teknologi Indonesia",
    role: "Software Engineer",
    period: "2022 - present",
    url: "https://jangkar.io/",
    image: "/images/company/jangkar.png",
  },
];

export default function WorkExperience() {
  return (
    <section className="py-12">
      <div className="flex items-center justify-between">
        <p className="text-[17px] font-normal text-[var(--text)] font-['Space_Grotesk'] uppercase opacity-50 tracking-widest">
          Work Experince
        </p>
      </div>
      <div className="mt-4 grid grid-cols-1 gap-1">
        {experiences.map((exp, i) => (
          <a
            key={i}
            className={`cursor-pointer flex items-center justify-between gap-6 w-full ${i > 0 ? "mt-5" : ""}`}
            href={exp.url}
          >
            <div className="flex items-center gap-6">
              <img
                draggable={false}
                src={exp.image}
                alt={exp.company}
                className="w-12 h-12 rounded-full border border-[var(--border)] opacity-75"
              />
              <div className="flex flex-col leading-5">
                <span className="text-[15px] font-normal text-[var(--text)] opacity-80">
                  {exp.company}
                </span>
                <span className="text-[15px] font-normal text-[var(--text)] opacity-60">
                  {exp.role}
                </span>
              </div>
            </div>
            <div className="self-center">
              <span className="text-[15px] font-normal text-[var(--text)] opacity-60 whitespace-nowrap">
                {exp.period}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
