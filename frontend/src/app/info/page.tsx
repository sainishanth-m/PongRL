"use client";

import React, { useState } from "react";
import { 
  Info, 
  BookOpen, 
  CheckCircle, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  FileText, 
  Award,
  ExternalLink,
  GraduationCap
} from "lucide-react";
import { PROJECT_INFO_DATA } from "@/data/projectInfoData";

export default function ProjectInfoPage() {
  const [openVivaIndex, setOpenVivaIndex] = useState<number | null>(0);

  const toggleViva = (index: number) => {
    setOpenVivaIndex(openVivaIndex === index ? null : index);
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      {/* Header */}
      <div className="pb-2">
        <div className="clay-pill-lavender inline-flex items-center gap-2 px-3 py-1 text-xs font-bold mb-3">
          <BookOpen className="w-3.5 h-3.5 text-indigo-700" />
          <span>Academic Thesis & Capstone Defense</span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight text-[#1e1b4b]">
          Project Information & Defense Dossier
        </h1>
        <p className="text-[#1e1b4b]/65 mt-2 text-sm sm:text-base max-w-3xl">
          Comprehensive academic documentation detailing the formal problem formulation,
          research methodology, IEEE references, and viva voce defense questions for PongRL Pro.
        </p>
      </div>

      {/* Problem Statement Card */}
      <div className="clay-lavender p-6">
        <div className="flex items-center gap-2 text-blue-600 font-semibold text-xs uppercase tracking-wider mb-2">
          <FileText className="w-4 h-4" />
          <span>Formal Problem Statement</span>
        </div>
        <h2 className="text-xl font-bold text-slate-900 mb-3">
          Vision-Based Policy Acquisition in Sparse Reward Domains
        </h2>
        <p className="text-sm text-slate-600 leading-relaxed">
          {PROJECT_INFO_DATA.problemStatement}
        </p>
      </div>

      {/* Objectives */}
      <div className="clay-mint p-6">
        <h2 className="text-lg font-extrabold text-[#1e1b4b] mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-emerald-700" />
          <span>Key Project Objectives</span>
        </h2>
        <div className="space-y-3">
          {PROJECT_INFO_DATA.objectives.map((obj, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3.5 rounded-2xl bg-white/65 border border-white/80">
              <CheckCircle className="w-4 h-4 text-emerald-700 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-[#1e1b4b] leading-relaxed font-semibold">{obj}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Methodology Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {PROJECT_INFO_DATA.methodology.map((meth, idx) => {
          const cardStyles = ["clay-sky", "clay-peach", "clay-lavender", "clay-mint"];
          return (
          <div key={idx} className={`${cardStyles[idx % cardStyles.length]} p-5`}>
            <span className="clay-pill-lavender px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider">Method 0{idx + 1}</span>
            <h3 className="text-base font-extrabold text-[#1e1b4b] mt-2 mb-2">{meth.title}</h3>
            <p className="text-xs text-[#1e1b4b]/75 leading-relaxed">{meth.desc}</p>
          </div>
          );
        })}
      </div>

      {/* Viva Voce Defense Q&A Accordion */}
      <div className="clay-peach p-6">
        <div className="flex items-center gap-2 text-[#9a3412] font-bold text-xs uppercase tracking-wider mb-2">
          <GraduationCap className="w-4 h-4" />
          <span>Capstone Examination Preparation</span>
        </div>
        <h2 className="text-lg font-extrabold text-[#1e1b4b] mb-2">
          Viva Voce Defense Questions & Answers
        </h2>
        <p className="text-xs text-[#1e1b4b]/65 mb-6">
          Rigorous technical explanations for common queries raised by university project evaluators:
        </p>

        <div className="space-y-3">
          {PROJECT_INFO_DATA.vivaQuestions.map((item, idx) => {
            const isOpen = openVivaIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl overflow-hidden transition-all bg-white/75 border border-white/90"
              >
                <button
                  onClick={() => toggleViva(idx)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-white/90 transition-colors"
                >
                  <span className="text-sm font-bold text-[#1e1b4b] pr-4">
                    Q{idx + 1}: {item.q}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#9a3412] flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#9a3412] flex-shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-[#1e1b4b]/80 leading-relaxed border-t border-orange-100 bg-white/50">
                    <p className="pt-3 font-medium text-[#1e1b4b]">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* IEEE References */}
      <div className="clay-white p-6">
        <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-slate-600" />
          <span>Academic References & Citations</span>
        </h2>
        <div className="divide-y divide-slate-100">
          {PROJECT_INFO_DATA.references.map((ref) => (
            <div key={ref.id} className="py-2.5 flex items-start gap-3 text-xs text-slate-600">
              <span className="font-mono text-slate-400 font-semibold flex-shrink-0">[{ref.id}]</span>
              <p className="leading-relaxed">{ref.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
