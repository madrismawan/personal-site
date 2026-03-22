import SocialMedia from "./SocialMedia";

export default function Footer() {
  return (
    <footer className="py-12">
      <div className="flex items-center justify-between">
        <span className="px-6 py-2 rounded-full text-[15px] font-normal text-[var(--text)] opacity-60 border border-[var(--border)]">
          <a href="/about" className="hover:underline"  rel="noopener noreferrer">
            I'm Rismawan
          </a>
        </span>
        <SocialMedia />
        <a
          href="mailto:rismawannugraha10@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[15px] font-normal text-[var(--text)] opacity-60 underline-spaced" 
        >
          Get in Touch
        </a>
      </div>
    </footer>
  );
}
