export default function Footer() {
  return (
    <footer className="mt-auto border-t border-indigo-100/80 bg-white/50 px-6 py-5 text-[#1e1b4b]/70">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div>
          <span className="font-bold text-[#1e1b4b]">PongRL Pro</span> — Autonomous Atari Pong Game Agent via Deep Reinforcement Learning
          <p className="text-[#1e1b4b]/50 mt-0.5 text-[11px]">B.Tech Capstone Project • SCOPE, VIT-AP University, Amaravati</p>
        </div>

        <div className="flex items-center gap-2.5 text-[11px] font-semibold">
          <span className="clay-pill-lavender px-2.5 py-0.5">Python 3.10+</span>
          <span className="clay-pill-mint px-2.5 py-0.5">PyTorch 2.x</span>
          <span className="clay-pill-lavender px-2.5 py-0.5">Gymnasium ALE</span>
        </div>
      </div>
    </footer>
  );
}
