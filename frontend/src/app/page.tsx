"use client";

import Link from "next/link";
import {
  Gamepad2,
  BarChart3,
  Layers,
  GitCompare,
  Cpu,
  Zap,
  ArrowRight,
  TrendingUp,
  Clock,
} from "lucide-react";
import MetricCard from "@/components/MetricCard";
import { PROJECT_SUMMARY } from "@/data/summary";
import { MODEL_BENCHMARKS } from "@/data/modelsData";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { REAL_TRAINING_POINTS } from "@/data/trainingData";

const DONUT_DATA = [
  { name: "REINFORCE MLP", value: 1280201, pct: "27%", color: "#52d692" },
  { name: "DQN Nature CNN", value: 1687206, pct: "36%", color: "#ff7a5c" },
  { name: "PPO Actor-Critic", value: 1690285, pct: "37%", color: "#a78bfa" },
];

const MILESTONE_ACTIVITY = [
  {
    badge: "E0",
    color: "bg-[#c7b8ff] text-[#312e81]",
    text: "Initial Baseline Policy — Random exploration in ALE/Pong-v5 (-20.40 reward)",
    tag: "Ep 0",
  },
  {
    badge: "E3k",
    color: "bg-[#9cebc0] text-[#064e3b]",
    text: "Inflection Point Reached — Ball tracking & return volleys stabilized (-11.20)",
    tag: "Ep 3,000",
  },
  {
    badge: "M",
    color: "bg-[#ffa28c] text-white",
    text: "uint8 Replay Quantization — Reduced buffer RAM from 22.5 GB to 1.41 GB (93.75%)",
    tag: "System",
  },
  {
    badge: "E6k",
    color: "bg-[#9fd1ff] text-[#1e3a8a]",
    text: "Peak Moving Reward Achieved — Sustained 18+ return rallies (-1.47 reward)",
    tag: "Ep 6,000",
  },
  {
    badge: "P",
    color: "bg-[#fde68a] text-[#78350f]",
    text: "Interactive 60 FPS Canvas & FastAPI Inference Engine Deployed",
    tag: "Live",
  },
];

export default function OverviewPage() {
  const sparklineData = REAL_TRAINING_POINTS.filter((_, i) => i % 6 === 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Header Bar (Matching Clayhub Overview Header) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1e1b4b]">
            PongRL Pro overview
          </h1>
          <span className="clay-pill-mint px-3.5 py-1 text-xs font-bold inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-emerald-600 animate-pulse" />
            6,001 Episodes
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/analytics"
            className="clay-btn-white px-4 py-2.5 text-xs font-bold inline-flex items-center gap-2"
          >
            <BarChart3 className="h-4 w-4 text-indigo-600" />
            <span>View Convergence</span>
          </Link>
          <Link
            href="/gameplay"
            className="clay-btn-coral px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2"
          >
            <Gamepad2 className="h-4 w-4" />
            <span>Play Against AI</span>
          </Link>
        </div>
      </div>

      {/* 4 Pastel Clay KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          variant="lavender"
          label="Total Training Episodes"
          value={PROJECT_SUMMARY.recordedEpisodes.toLocaleString()}
          change="+100% ↑"
          changeType="positive"
          subtitle="Consecutive episodes logged in ALE/Pong-v5"
          icon={Clock}
        />
        <MetricCard
          variant="mint"
          label="Peak Moving Reward"
          value={PROJECT_SUMMARY.peakRunningReward.toFixed(2)}
          change="+18.53 ↑"
          changeType="positive"
          subtitle="Converged from -20.0 baseline to near parity"
          icon={TrendingUp}
        />
        <MetricCard
          variant="peach"
          label="Active Architectures"
          value={PROJECT_SUMMARY.activeModels}
          change="3 Models"
          changeType="neutral"
          subtitle="REINFORCE, Double DQN & PPO benchmarks"
          icon={Layers}
        />
        <MetricCard
          variant="sky"
          label="RAM Compression"
          value="93.75%"
          change="1.41 GB"
          changeType="positive"
          subtitle="uint8 circular buffer (down from 22.5 GB)"
          icon={Zap}
        />
      </div>

      {/* Middle Row: Area Chart (Lavender Clay) + Donut Chart (Mint Clay) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Convergence Area Chart */}
        <div className="lg:col-span-7 clay-lavender p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h2 className="text-base font-bold text-[#1e1b4b]">
                Reward convergence over episodes
              </h2>
              <p className="text-xs text-[#1e1b4b]/60">
                50-episode moving average (-20.4 to -1.47)
              </p>
            </div>
            <Link
              href="/analytics"
              className="clay-pill-coral px-3 py-1 text-[11px] font-bold inline-flex items-center gap-1"
            >
              Ep 6000 — -1.47
            </Link>
          </div>

          <div className="h-64 w-full bg-white/45 rounded-2xl p-3 border border-white/60">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
                <defs>
                  <linearGradient id="clayPurpleGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#a78bfa" stopOpacity={0.05} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="episode"
                  tick={{ fontSize: 10, fill: "#4c1d95" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  domain={[-21, 0]}
                  tick={{ fontSize: 10, fill: "#4c1d95" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ff7355",
                    color: "#ffffff",
                    border: "none",
                    borderRadius: "14px",
                    fontSize: "11px",
                    fontWeight: 700,
                    boxShadow: "0 8px 18px rgba(255,115,85,0.35)",
                  }}
                  itemStyle={{ color: "#ffffff" }}
                  labelStyle={{ color: "#ffe4dc" }}
                  formatter={(val: unknown) => [`${val} Reward`, "MA(50)"]}
                  labelFormatter={(label) => `Episode ${label}`}
                />
                <Area
                  type="monotone"
                  dataKey="ma50"
                  stroke="#6d28d9"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#clayPurpleGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Model Parameter Mix Donut Card */}
        <div className="lg:col-span-5 clay-mint p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-[#1e1b4b]">
              Model parameter mix
            </h2>
            <p className="text-xs text-[#1e1b4b]/60">
              Total weights across 3 implemented RL architectures
            </p>
          </div>

          <div className="relative h-48 w-full flex items-center justify-center my-2">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={DONUT_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={52}
                  outerRadius={76}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="rgba(255,255,255,0.8)"
                  strokeWidth={2}
                >
                  {DONUT_DATA.map((entry, idx) => (
                    <Cell key={idx} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderRadius: "12px",
                    border: "none",
                    fontSize: "11px",
                    boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                  }}
                  formatter={(val: unknown) => [`${Number(val).toLocaleString()} params`, "Weights"]}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-extrabold text-[#1e1b4b]">4.66M</span>
              <span className="text-[10px] font-semibold text-[#1e1b4b]/60">Total params</span>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            {DONUT_DATA.map((item) => (
              <div key={item.name} className="flex items-center justify-between font-semibold text-[#1e1b4b]/80">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span>{item.name}</span>
                </div>
                <span className="font-bold text-[#1e1b4b]">{item.pct}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Peach Clay Activity / Milestones List (Matching "Recent activity") */}
      <div className="clay-peach p-6 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-[#1e1b4b]">
            Training milestones & system highlights
          </h2>
          <Link
            href="/info"
            className="text-xs font-bold text-[#9a3412] hover:underline flex items-center gap-1"
          >
            Full Dossier <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="space-y-2">
          {MILESTONE_ACTIVITY.map((item, idx) => (
            <div
              key={idx}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 bg-white/55 hover:bg-white/80 transition-colors rounded-2xl px-4 py-2.5 border border-white/70"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-extrabold shadow-2xs ${item.color}`}
                >
                  {item.badge}
                </span>
                <span className="text-xs font-semibold text-[#1e1b4b]">{item.text}</span>
              </div>
              <span className="self-start sm:self-center text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/80 text-[#9a3412] shadow-2xs shrink-0">
                {item.tag}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Stack Clay Pills */}
      <div className="clay-white p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Cpu className="h-4 w-4 text-indigo-600" />
          <h2 className="text-sm font-bold uppercase tracking-wider text-[#1e1b4b]">
            Engineering Stack & Quick Actions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {PROJECT_SUMMARY.techStack.map((tech) => (
            <div
              key={tech.name}
              className="rounded-2xl bg-[#f7f4ff] border border-white p-3.5 shadow-[inset_0_2px_4px_rgba(255,255,255,0.9),0_4px_10px_rgba(109,93,168,0.06)]"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="font-bold text-[#1e1b4b] text-xs">{tech.name}</span>
                <span className="text-[10px] font-bold text-indigo-700 bg-white px-2 py-0.5 rounded-full">
                  {tech.category}
                </span>
              </div>
              <p className="text-[11px] text-[#1e1b4b]/65 leading-snug">{tech.description}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <Link href="/gameplay" className="clay-sky p-4 flex items-center justify-between group">
            <div>
              <h3 className="font-bold text-sm text-[#1e1b4b]">Live Pong Arena</h3>
              <p className="text-[11px] text-[#1e1b4b]/65 mt-0.5">60 FPS Human vs AI Court</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#1e1b4b] group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/comparison" className="clay-lavender p-4 flex items-center justify-between group">
            <div>
              <h3 className="font-bold text-sm text-[#1e1b4b]">Algorithm Comparison</h3>
              <p className="text-[11px] text-[#1e1b4b]/65 mt-0.5">
                {MODEL_BENCHMARKS.map((m) => m.algorithm).join(" · ")}
              </p>
            </div>
            <GitCompare className="h-4 w-4 text-[#1e1b4b] group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/docs" className="clay-mint p-4 flex items-center justify-between group">
            <div>
              <h3 className="font-bold text-sm text-[#1e1b4b]">Documentation Portal</h3>
              <p className="text-[11px] text-[#1e1b4b]/65 mt-0.5">Math, APIs & Quickstart</p>
            </div>
            <ArrowRight className="h-4 w-4 text-[#1e1b4b] group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </div>
  );
}
