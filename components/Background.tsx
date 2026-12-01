"use client";

// Subtle gradient orbs + faint grid behind everything. Fixed, pointer-events-none.
export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="bg-grid absolute inset-0" />
      <div className="animate-float-slow absolute -top-32 left-[8%] h-96 w-96 rounded-full bg-violet-500/20 blur-[120px] dark:bg-violet-600/25" />
      <div
        className="animate-float-slow absolute top-[38%] right-[4%] h-80 w-80 rounded-full bg-fuchsia-500/15 blur-[110px] dark:bg-fuchsia-600/20"
        style={{ animationDelay: "-5s" }}
      />
      <div
        className="animate-float-slow absolute bottom-[-10%] left-[30%] h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px] dark:bg-cyan-500/15"
        style={{ animationDelay: "-9s" }}
      />
    </div>
  );
}
