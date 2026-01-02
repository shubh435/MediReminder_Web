export default function AppIcon() {
  return (
    <div className="h-12 w-12 rounded-2xl bg-white/20 border border-white/30 flex items-center justify-center shadow">
      <svg
        className="h-7 w-7 text-[#F8FAFC]"
        viewBox="0 0 48 48"
        fill="none"
        stroke="currentColor"
      >
        <rect x="8" y="8" width="32" height="32" rx="8" strokeWidth="2" />
        <path strokeWidth="2" strokeLinecap="round" d="M18 26c4-6 10-6 14 0" />
        <circle cx="22" cy="20" r="2" fill="currentColor" />
        <path strokeWidth="2" strokeLinecap="round" d="M32 15l3 3-3 3" />
      </svg>
    </div>
  );
}
