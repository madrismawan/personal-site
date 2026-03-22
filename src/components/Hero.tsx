import {
  ArrowUpRightIcon,
} from "./Icons";
import SocialMedia from "./SocialMedia";

export default function Hero() {
  return (
    <div className="intro flex flex-1 items-center relative">
      <div className="animated-bg" />
      <div className="text-left relative z-10">
        <p className="text-[30px] leading-10 font-semibold sm:text-[55px] sm:leading-16.5 sm:font-bold text-(--text) opacity-90">
          Problem Solver &amp;
        </p>
        <p className="text-[30px] leading-10 font-semibold sm:text-[55px] sm:leading-16.5 sm:font-bold text-(--text) opacity-90">
          Software Engineer
        </p>
        <p className="text-[17px] font-normal text-(--text) opacity-80 max-w-lg mt-4">
          Building scalable and efficient systems with a focus on backend development, microservices architecture, and real-world business solutions. Experienced in delivering impactful systems across multiple industries.
        </p>
        <div className="mt-4 flex flex-col gap-5">
          <a
            href="#featured-projects"
            className="inline-flex items-center gap-2 self-start px-4 py-2.5 rounded-2xl text-[15px] font-normal text-(--text) opacity-80 bg-transparent border border-(--border) hover:border-(--border-hover) hover:opacity-100"
          >
            View Projects &amp; Impact
            <ArrowUpRightIcon />
          </a>

          <SocialMedia />
        </div>
      </div>
    </div>
  );
}
