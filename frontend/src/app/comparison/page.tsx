"use client";

import { useState } from "react";
import { 
  GitCompare, 
  Layers, 
  Zap, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  TrendingUp,
  Cpu,
  Clock,
  HardDrive
} from "lucide-react";
import { MODEL_BENCHMARKS, CHECKPOINTS_INVENTORY } from "@/data/modelsData";
import { 
  ResponsiveContainer, 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  Tooltip, 
  CartesianGrid,
  Legend
} from "recharts";

export default function ComparisonPage() {
  const [selectedAlgo, setSelectedAlgo] = useState("all");

  const filteredModels = selectedAlgo === "all" 
    ? MODEL_BENCHMARKS 
    : MODEL_BENCHMARKS.filter(m => m.algorithm.toLowerCase() === selectedAlgo.toLowerCase());

  // Chart data for algorithms
  const chartData = MODEL_BENCHMARKS.map(m => ({
    algorithm: m.algorithm,
    peakReward: m.asymptoticReward,
    sampleEfficiency: m.sampleEfficiencyEpisodes,
    latency: m.inferenceLatencyMs,
    memory: m.memoryUsageMb
  }));

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-2">
        <div>
          <div className="clay-pill-lavender inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold mb-2">
            <GitCompare className="h-3.5 w-3.5 text-indigo-700" />
            Empirical Benchmark Comparison
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#1e1b4b]">
            Reinforcement Learning Algorithm Comparison
          </h1>
          <p className="mt-2 text-sm text-[#1e1b4b]/65 max-w-2xl leading-relaxed">
            Direct head-to-head empirical comparison across the three implemented reinforcement learning paradigms in PongRL Pro: 
            <strong> REINFORCE</strong>, <strong>Deep Q-Networks (DQN)</strong>, and <strong>Proximal Policy Optimization (PPO)</strong>.
          </p>
        </div>

        {/* Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-[#1e1b4b]/65 font-semibold">Filter Algorithm:</span>
          <select
            value={selectedAlgo}
            onChange={(e) => setSelectedAlgo(e.target.value)}
            className="clay-btn-white px-4 py-2.5 text-xs font-bold text-[#1e1b4b] focus:outline-none cursor-pointer"
          >
            <option value="all">All 3 Algorithms</option>
            <option value="reinforce">REINFORCE (Policy Gradient)</option>
            <option value="dqn">DQN (Value-Based)</option>
            <option value="ppo">PPO (Actor-Critic)</option>
          </select>
        </div>
      </div>

      {/* Model Benchmark Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredModels.map((model, idx) => {
          const cardVariants = ["clay-lavender", "clay-mint", "clay-peach"];
          const cardClass = cardVariants[idx % cardVariants.length];
          return (
          <div key={model.algorithm} className={`${cardClass} p-6 flex flex-col justify-between space-y-4`}>
            <div>
              <div className="flex items-center justify-between border-b border-white/60 pb-3">
                <span className="text-lg font-extrabold text-[#1e1b4b] tracking-tight">{model.algorithm}</span>
                <span className="text-[10px] uppercase font-bold text-[#1e1b4b] bg-white/75 px-2.5 py-0.5 rounded-full shadow-2xs">
                  {model.category}
                </span>
              </div>

              <div className="space-y-2.5 pt-3 text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-[#1e1b4b]/65">Neural Architecture:</span>
                  <strong className="text-[#1e1b4b] font-bold">{model.architecture}</strong>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1e1b4b]/65">Trainable Weights:</span>
                  <span className="font-mono font-bold text-[#1e1b4b]">{model.parameters.toLocaleString()} params</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1e1b4b]/65">Asymptotic Peak Reward:</span>
                  <span className="clay-pill-mint px-2 py-0.5 font-mono font-extrabold text-xs">
                    {model.asymptoticReward > 0 ? `+${model.asymptoticReward}` : model.asymptoticReward}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1e1b4b]/65">Sample Efficiency (&gt;-10):</span>
                  <span className="font-mono font-semibold text-[#1e1b4b]">{model.sampleEfficiencyEpisodes.toLocaleString()} episodes</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1e1b4b]/65">Forward Latency:</span>
                  <span className="font-mono font-bold text-[#1e1b4b]">{model.inferenceLatencyMs} ms / frame</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#1e1b4b]/65">Host Memory Footprint:</span>
                  <span className="font-mono font-semibold text-[#1e1b4b]">{model.memoryUsageMb} MB</span>
                </div>
              </div>

              {/* Pros & Cons */}
              <div className="pt-4 mt-3 border-t border-white/60 space-y-2 text-[11px]">
                <div className="text-[#064e3b] font-medium space-y-1">
                  {model.pros.map((pro, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5 text-emerald-700" />
                      <span>{pro}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <span className="inline-block text-[10px] font-bold text-[#1e1b4b] bg-white/75 px-3 py-1.5 rounded-full w-full text-center shadow-2xs">
                Status: {model.status}
              </span>
            </div>
          </div>
          );
        })}
      </div>

      {/* Comparison Visual Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Peak Reward Chart */}
        <div className="clay-lavender p-6 space-y-3">
          <div className="pb-1">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1e1b4b]">
              Asymptotic Peak Reward Comparison
            </h3>
            <p className="text-xs text-[#1e1b4b]/65 mt-0.5">Maximum sustained moving average reward in ALE/Pong-v5</p>
          </div>
          <div className="h-56 w-full bg-white/55 rounded-2xl p-3 border border-white/75">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 15, right: 15, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e9d5ff" vertical={false} />
                <XAxis dataKey="algorithm" tick={{ fontSize: 11, fill: '#4c1d95' }} axisLine={false} tickLine={false} />
                <YAxis domain={[-3, 3]} tick={{ fontSize: 11, fill: '#4c1d95' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ff7355', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(val: any) => [`${val} Reward`, 'Asymptotic Peak']}
                />
                <Bar dataKey="peakReward" fill="#7c3aed" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Inference Latency Chart */}
        <div className="clay-sky p-6 space-y-3">
          <div className="pb-1">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1e1b4b]">
              Forward Inference Latency (ms / frame)
            </h3>
            <p className="text-xs text-[#1e1b4b]/65 mt-0.5">Lower latency allows higher real-time frame rates in live gameplay</p>
          </div>
          <div className="h-56 w-full bg-white/55 rounded-2xl p-3 border border-white/75">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 15, right: 15, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#bfdbfe" vertical={false} />
                <XAxis dataKey="algorithm" tick={{ fontSize: 11, fill: '#1e3a8a' }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 5]} tick={{ fontSize: 11, fill: '#1e3a8a' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ff7355', color: '#fff', border: 'none', borderRadius: '12px', fontSize: '11px', fontWeight: 700 }}
                  itemStyle={{ color: '#fff' }}
                  formatter={(val: any) => [`${val} ms`, 'Inference Latency']}
                />
                <Bar dataKey="latency" fill="#ff7355" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Model Checkpoint Inventory Table */}
      <div className="clay-peach p-6 space-y-4">
        <div className="pb-1">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#1e1b4b]">
            Available Weights & Checkpoints Inventory
          </h3>
          <p className="text-xs text-[#1e1b4b]/65 mt-0.5">Physical weights stored in the project directory</p>
        </div>

        <div className="overflow-x-auto bg-white/60 rounded-2xl p-2 border border-white/80">
          <table className="w-full text-left text-xs">
            <thead className="text-[#1e1b4b]/70 font-bold border-b border-orange-200/50">
              <tr>
                <th className="py-2.5 px-3">File Name</th>
                <th className="py-2.5 px-3">Format</th>
                <th className="py-2.5 px-3">Architecture</th>
                <th className="py-2.5 px-3">Episodes</th>
                <th className="py-2.5 px-3">Peak Reward</th>
                <th className="py-2.5 px-3">File Size</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-orange-100/60 text-[#1e1b4b] font-medium">
              {CHECKPOINTS_INVENTORY.map((ckpt) => (
                <tr key={ckpt.name} className="hover:bg-white/60 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-[#1e1b4b]">{ckpt.name}</td>
                  <td className="py-2.5 px-3 text-[#1e1b4b]/65">{ckpt.format}</td>
                  <td className="py-2.5 px-3">{ckpt.architecture}</td>
                  <td className="py-2.5 px-3 font-mono">{ckpt.episodes.toLocaleString()}</td>
                  <td className="py-2.5 px-3 font-mono font-extrabold text-emerald-700">{ckpt.peakReward}</td>
                  <td className="py-2.5 px-3 font-mono text-[#1e1b4b]/65">{ckpt.sizeMb} MB</td>
                  <td className="py-2.5 px-3">
                    <span className="clay-pill-mint inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5">
                      <CheckCircle2 className="h-3 w-3" /> Compatible
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
