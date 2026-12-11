"use client";

import React, { useState } from "react";
import { 
  Cpu, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Sliders, 
  Binary, 
  Eye, 
  Database,
  Activity,
  Zap,
  Sparkles
} from "lucide-react";
import { NATURE_CNN_LAYERS, KARPATHY_MLP_LAYERS, WORKFLOW_STAGES } from "@/data/architectureData";

export default function ArchitecturePage() {
  const [activeTab, setActiveTab] = useState<"pipeline" | "cnn" | "mlp" | "math">("pipeline");

  const totalCnnParams = NATURE_CNN_LAYERS.reduce((acc, curr) => acc + curr.parameters, 0);
  const totalMlpParams = KARPATHY_MLP_LAYERS.reduce((acc, curr) => acc + curr.parameters, 0);

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      {/* Header */}
      <div className="pb-2">
        <div className="clay-pill-lavender inline-flex items-center gap-2 px-3 py-1 text-xs font-bold mb-3">
          <Layers className="w-3.5 h-3.5 text-indigo-700" />
          <span>Deep Neural Network Topologies</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1e1b4b]">
          Model Architecture & Pipeline
        </h1>
        <p className="text-[#1e1b4b]/65 mt-2 text-sm sm:text-base max-w-3xl">
          Detailed architectural breakdown of the 5-stage computer vision preprocessing pipeline,
          Mnih et al. Nature CNN, Andrej Karpathy Policy MLP, and rigorous mathematical formulations.
        </p>

        {/* Tab Navigation */}
        <div className="flex flex-wrap gap-2.5 mt-6">
          {[
            { id: "pipeline", label: "10-Step RL Pipeline", icon: Activity },
            { id: "cnn", label: "Nature CNN (DQN / PPO)", icon: Cpu },
            { id: "mlp", label: "Policy MLP (REINFORCE)", icon: Binary },
            { id: "math", label: "Mathematical Formulations", icon: Zap },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold transition-all ${
                  isActive
                    ? "clay-btn-coral text-white"
                    : "clay-btn-white text-[#1e1b4b]"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: 10-STEP PIPELINE */}
      {activeTab === "pipeline" && (
        <div className="space-y-8">
          <div className="clay-lavender p-6">
            <h2 className="text-lg font-extrabold text-[#1e1b4b] mb-2">
              End-to-End Reinforcement Learning Pipeline
            </h2>
            <p className="text-sm text-[#1e1b4b]/65 mb-6">
              How raw emulator memory transforms into discrete Atari controller signals in 16.6 milliseconds:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {WORKFLOW_STAGES.map((stage) => (
                <div
                  key={stage.step}
                  className="flex items-start gap-4 p-4 rounded-2xl border border-white/80 bg-white/65 hover:bg-white/85 transition-colors"
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded-full clay-pill-coral flex items-center justify-center font-extrabold text-xs">
                    {stage.step}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#1e1b4b]">{stage.title}</h3>
                    <p className="text-xs text-[#1e1b4b]/70 mt-1 leading-relaxed">{stage.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Computer Vision Preprocessing Showcase */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="clay-peach p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9a3412]">Step 1</span>
                <span className="text-xs px-2.5 py-0.5 bg-white/75 rounded-full text-[#1e1b4b] font-mono font-bold">210×160 RGB</span>
              </div>
              <h3 className="text-sm font-bold text-[#1e1b4b]">Raw Atari Frame</h3>
              <p className="text-xs text-[#1e1b4b]/70 mt-1 mb-4">
                Full Stella emulator render with 100,800 scalar values, including margins and scoreboard.
              </p>
              <div className="h-32 bg-slate-900 rounded-2xl flex items-center justify-center text-slate-400 text-xs font-mono border-2 border-white/60">
                [ Raw Atari 2600 Frame ]
              </div>
            </div>

            <div className="clay-sky p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-blue-900">Step 2-4</span>
                <span className="text-xs px-2.5 py-0.5 bg-white/75 rounded-full text-blue-900 font-mono font-bold">80×80 Bin</span>
              </div>
              <h3 className="text-sm font-bold text-[#1e1b4b]">Arena Crop & Binarize</h3>
              <p className="text-xs text-[#1e1b4b]/70 mt-1 mb-4">
                Scoreboard cropped, downscaled 2:1, background masked, paddles thresholded to {`{0, 1}`}.
              </p>
              <div className="h-32 bg-slate-950 rounded-2xl flex items-center justify-center text-slate-400 text-xs font-mono border-2 border-white/60">
                [ 80×80 Cropped Matrix ]
              </div>
            </div>

            <div className="clay-mint p-5">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-900">Step 5 (Velocity)</span>
                <span className="text-xs px-2.5 py-0.5 bg-white/75 rounded-full text-emerald-900 font-mono font-bold">Δst Vector</span>
              </div>
              <h3 className="text-sm font-bold text-[#1e1b4b]">Frame Differencing</h3>
              <p className="text-xs text-[#1e1b4b]/70 mt-1 mb-4">
                Δst = st - st-1 explicitly yields motion vectors (+1 ball current, -1 ball previous).
              </p>
              <div className="h-32 bg-slate-900 rounded-2xl flex items-center justify-center text-emerald-400 text-xs font-mono border-2 border-white/60">
                [ Δst Temporal Vector ]
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: NATURE CNN */}
      {activeTab === "cnn" && (
        <div className="space-y-6">
          <div className="clay-sky p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-extrabold text-[#1e1b4b]">
                  Nature CNN Architecture (Mnih et al., 2015)
                </h2>
                <p className="text-sm text-[#1e1b4b]/65 mt-1">
                  Used by Deep Q-Networks (DQN) and Proximal Policy Optimization (PPO).
                </p>
              </div>
              <div className="clay-pill-lavender inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono font-bold">
                <span>Total Parameters:</span>
                <span className="font-extrabold text-indigo-800">{totalCnnParams.toLocaleString()}</span>
              </div>
            </div>

            <div className="overflow-x-auto bg-white/65 rounded-2xl p-2 border border-white/80">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-blue-200/60 text-xs font-bold text-[#1e1b4b]/70 uppercase">
                    <th className="py-3 px-4">Layer</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Configuration</th>
                    <th className="py-3 px-4">Output Dimensions</th>
                    <th className="py-3 px-4 text-right">Parameters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-blue-100/60 text-[#1e1b4b]">
                  {NATURE_CNN_LAYERS.map((layer, idx) => (
                    <tr key={idx} className="hover:bg-white/60 transition-colors">
                      <td className="py-3 px-4 font-bold text-[#1e1b4b]">{layer.layer}</td>
                      <td className="py-3 px-4 text-xs font-medium">{layer.type}</td>
                      <td className="py-3 px-4 font-mono text-xs text-[#1e1b4b]/70">{layer.config}</td>
                      <td className="py-3 px-4 font-mono text-xs text-blue-700 font-bold">{layer.outputShape}</td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-[#1e1b4b]/65">
                        {layer.parameters > 0 ? layer.parameters.toLocaleString() : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* CNN Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="clay-lavender p-5">
              <h4 className="text-sm font-bold text-[#1e1b4b]">Spatio-Temporal Stacking</h4>
              <p className="text-xs text-[#1e1b4b]/70 mt-2 leading-relaxed">
                Stacks 4 consecutive frames (4 × 84 × 84) to eliminate partial observability, giving the convolutional filters complete trajectory information.
              </p>
            </div>
            <div className="clay-mint p-5">
              <h4 className="text-sm font-bold text-[#1e1b4b]">Hierarchical Feature Maps</h4>
              <p className="text-xs text-[#1e1b4b]/70 mt-2 leading-relaxed">
                Conv1 extracts spatial edge orientations; Conv2 captures paddle contours; Conv3 models complex ball-paddle collision geometry.
              </p>
            </div>
            <div className="clay-peach p-5">
              <h4 className="text-sm font-bold text-[#1e1b4b]">Dual Head Adaptability</h4>
              <p className="text-xs text-[#1e1b4b]/70 mt-2 leading-relaxed">
                In DQN, outputs 6 discrete Q-values Q(s, a). In PPO, branches into an Actor policy head π(a|s) and a Critic state-value head V(s).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: KARPATHY MLP */}
      {activeTab === "mlp" && (
        <div className="space-y-6">
          <div className="clay-mint p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-lg font-extrabold text-[#1e1b4b]">
                  Karpathy Policy Network (REINFORCE Baseline)
                </h2>
                <p className="text-sm text-[#1e1b4b]/65 mt-1">
                  High-speed 2-layer Multi-Layer Perceptron operating on flattened 80×80 difference frames.
                </p>
              </div>
              <div className="clay-pill-mint inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono font-bold">
                <span>Total Parameters:</span>
                <span className="font-extrabold text-emerald-900">{totalMlpParams.toLocaleString()}</span>
              </div>
            </div>

            <div className="overflow-x-auto bg-white/65 rounded-2xl p-2 border border-white/80">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-emerald-200/60 text-xs font-bold text-[#1e1b4b]/70 uppercase">
                    <th className="py-3 px-4">Layer</th>
                    <th className="py-3 px-4">Type</th>
                    <th className="py-3 px-4">Configuration</th>
                    <th className="py-3 px-4">Output Dimensions</th>
                    <th className="py-3 px-4 text-right">Parameters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-100/60 text-[#1e1b4b]">
                  {KARPATHY_MLP_LAYERS.map((layer, idx) => (
                    <tr key={idx} className="hover:bg-white/60 transition-colors">
                      <td className="py-3 px-4 font-bold text-[#1e1b4b]">{layer.layer}</td>
                      <td className="py-3 px-4 text-xs font-medium">{layer.type}</td>
                      <td className="py-3 px-4 font-mono text-xs text-[#1e1b4b]/70">{layer.config}</td>
                      <td className="py-3 px-4 font-mono text-xs text-emerald-700 font-bold">{layer.outputShape}</td>
                      <td className="py-3 px-4 text-right font-mono text-xs text-[#1e1b4b]/65">
                        {layer.parameters > 0 ? layer.parameters.toLocaleString() : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-200 rounded-3xl p-6 shadow-md font-mono text-xs space-y-4">
            <div className="flex items-center justify-between text-slate-400 border-b border-slate-800 pb-2">
              <span className="font-bold text-slate-300">PyTorch Implementation Snippet (`src/model.py`)</span>
              <span>KarpathyPolicyNet</span>
            </div>
            <pre className="text-slate-300 overflow-x-auto leading-relaxed">
{`class KarpathyPolicyNet(nn.Module):
    def __init__(self, input_dim=6400, hidden_dim=200):
        super(KarpathyPolicyNet, self).__init__()
        self.fc1 = nn.Linear(input_dim, hidden_dim, bias=False)
        self.fc2 = nn.Linear(hidden_dim, 1, bias=False)

    def forward(self, x):
        h = torch.relu(self.fc1(x))
        out = torch.sigmoid(self.fc2(h))
        return out  # Scalar probability P(UP)`}
            </pre>
          </div>
        </div>
      )}

      {/* TAB 4: MATHEMATICAL FORMULATIONS */}
      {activeTab === "math" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card 1: Policy Gradient */}
          <div className="clay-lavender p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="clay-pill-lavender px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider">REINFORCE</span>
              <span className="text-xs px-2.5 py-0.5 bg-white/75 rounded-full text-[#1e1b4b] font-mono font-semibold">Williams (1992)</span>
            </div>
            <h3 className="text-base font-extrabold text-[#1e1b4b]">Policy Gradient Theorem</h3>
            <div className="p-4 bg-white/65 rounded-2xl font-mono text-sm text-center border border-white/80 text-[#1e1b4b] overflow-x-auto">
              ∇_θ J(θ) = E [ ∑_t ∇_θ log π_θ(a_t | s_t) · G_t ]
            </div>
            <p className="text-xs text-[#1e1b4b]/75 leading-relaxed">
              Ascends the gradient of expected cumulative reward. Monte Carlo return G_t is discounted by γ = 0.99 and standardized:
            </p>
            <div className="p-3 bg-white/65 rounded-xl font-mono text-xs text-[#1e1b4b] text-center border border-white/80">
              A_t = (G_t - μ_G) / (σ_G + 1e-5)
            </div>
          </div>

          {/* Card 2: Deep Q-Learning */}
          <div className="clay-mint p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="clay-pill-mint px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider">DQN</span>
              <span className="text-xs px-2.5 py-0.5 bg-white/75 rounded-full text-[#1e1b4b] font-mono font-semibold">Mnih et al. (2015)</span>
            </div>
            <h3 className="text-base font-extrabold text-[#1e1b4b]">Bellman Mean Squared Error</h3>
            <div className="p-4 bg-white/65 rounded-2xl font-mono text-sm text-center border border-white/80 text-[#1e1b4b] overflow-x-auto">
              L(θ) = E [ ( r + γ max_a' Q(s', a'; θ^-) - Q(s, a; θ) )² ]
            </div>
            <p className="text-xs text-[#1e1b4b]/75 leading-relaxed">
              Minimizes temporal difference error using quasi-static target network parameters θ^- updated every 1,000 steps to prevent divergence.
            </p>
          </div>

          {/* Card 3: PPO Clipped Surrogate */}
          <div className="clay-sky p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="clay-pill-lavender px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider">PPO</span>
              <span className="text-xs px-2.5 py-0.5 bg-white/75 rounded-full text-[#1e1b4b] font-mono font-semibold">Schulman et al. (2017)</span>
            </div>
            <h3 className="text-base font-extrabold text-[#1e1b4b]">Clipped Surrogate Objective</h3>
            <div className="p-4 bg-white/65 rounded-2xl font-mono text-sm text-center border border-white/80 text-[#1e1b4b] overflow-x-auto">
              L^CLIP(θ) = E [ min( r_t(θ) A_t, clip(r_t(θ), 1-ε, 1+ε) A_t ) ]
            </div>
            <p className="text-xs text-[#1e1b4b]/75 leading-relaxed">
              Where r_t(θ) = π_θ(a_t|s_t) / π_θold(a_t|s_t). Clipping bounds the probability ratio to [0.8, 1.2], preserving stability in stochastic policy spaces.
            </p>
          </div>

          {/* Card 4: Memory Optimization Math */}
          <div className="clay-peach p-6 space-y-4">
            <div className="flex items-center justify-between">
              <span className="clay-pill-coral px-2.5 py-0.5 text-xs font-extrabold uppercase tracking-wider">Systems Engineering</span>
              <span className="text-xs px-2.5 py-0.5 bg-white/75 rounded-full text-[#1e1b4b] font-mono font-semibold">Buffer Quantization</span>
            </div>
            <h3 className="text-base font-extrabold text-[#1e1b4b]">uint8 Memory Compression</h3>
            <div className="p-4 bg-white/65 rounded-2xl font-mono text-sm text-center border border-white/80 text-[#1e1b4b] overflow-x-auto">
              ΔMemory = 1 - (1 byte / 16 bytes) = 93.75% Savings
            </div>
            <p className="text-xs text-[#1e1b4b]/75 leading-relaxed">
              Standard PyTorch float32 storage requires 22.5 GB for 100k transitions. By storing raw frames as 8-bit uint8 and lazily dividing by 255.0 on GPU batch transfer, memory is compressed to 1.41 GB.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
