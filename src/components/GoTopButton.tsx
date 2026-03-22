import { useScrollTop } from "../hooks/useScrollTop";

export default function GoTopButton() {
  const { visible, scrollToTop } = useScrollTop();

  if (!visible) return null;

  return (
    <button
      onClick={scrollToTop}
      className="fixed bottom-5 right-7 z-50 text-[15px] font-normal text-[var(--text)] rounded-full px-6 py-2 border border-[var(--border)] hover:border-[var(--border-hover)] cursor-pointer"
      style={{
        background: "var(--glass-bg)",
        backdropFilter: "blur(2px)",
        WebkitBackdropFilter: "blur(2px)",
      }}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="opacity-90"
      >
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  );
}
