import { motion } from "motion/react";
import React, { useState } from "react";
import { PIXEL_PORTFOLIO } from "./data";
import { ChevronRight, Mail, Phone, ExternalLink, MapPin, Award } from "lucide-react";

type TabState = "STATUS" | "QUESTS" | "LORE";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabState>("STATUS");
  const [isStarted, setIsStarted] = useState(false);

  // Intro Screen
  if (!isStarted) {
    return (
      <div className="min-h-screen bg-[#121212] flex flex-col items-center justify-center p-4 relative overflow-hidden font-mono text-white select-none">
        <div 
          className="fixed inset-0 pointer-events-none opacity-[0.03] z-50" 
          style={{ background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 4px, 3px 100%' }}
        />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl w-full z-10"
        >
          <div className="w-36 h-36 mx-auto bg-[#333] border-4 border-white mb-8 flex items-center justify-center text-6xl shadow-[4px_4px_0px_0px_rgba(0,255,255,0.5)]">
            👾
          </div>
          <h1 className="text-4xl md:text-6xl text-white mb-2 font-black tracking-tighter uppercase drop-shadow-[0_0_10px_rgba(0,255,255,0.8)] leading-tight">
            ANANYA P.<br/>HIREMATH
          </h1>
          <p className="text-xl md:text-2xl text-pink-400 mb-16 uppercase tracking-widest font-bold animate-pulse">
            Level 21 | Full Stack Developer
          </p>
          
          <button 
            onClick={() => setIsStarted(true)}
            className="border-4 border-white bg-[#39ff14] text-black px-8 py-5 font-black uppercase text-lg md:text-xl shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] hover:bg-white transition-colors"
          >
            INSERT COIN & PRESS START
          </button>
        </motion.div>
      </div>
    );
  }

  // Main Interface
  return (
    <div className="min-h-screen bg-[#121212] p-4 md:p-8 font-mono text-white relative select-none">
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.03] z-50" 
        style={{ background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 4px, 3px 100%' }}
      />
      
      <div className="max-w-5xl mx-auto space-y-8 relative z-10">
        
        {/* Header Ribbon */}
        <header className="border-4 border-white p-6 bg-[#1a1a1a] shadow-[8px_8px_0px_0px_rgba(255,0,255,0.5)]">
          <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
            <div>
              <h1 className="text-3xl lg:text-4xl text-white mb-3 font-black uppercase italic tracking-tighter group flex items-center gap-4">
                <div className="w-16 h-16 bg-[#333] border-4 border-white flex items-center justify-center text-3xl shadow-[4px_4px_0px_0px_rgba(0,255,255,0.5)]">
                  👾
                </div>
                {PIXEL_PORTFOLIO.player.name}
              </h1>
              <div className="inline-block bg-pink-500 text-black font-bold px-3 py-1 mb-4 border-2 border-white uppercase text-xs tracking-widest shadow-[0_0_10px_rgba(236,72,153,0.5)]">
                {PIXEL_PORTFOLIO.player.class}
              </div>
              <p className="text-sm md:text-base opacity-90 max-w-3xl leading-relaxed">
                {PIXEL_PORTFOLIO.player.summary}
              </p>
            </div>
            
            <div className="flex flex-col gap-3 font-bold text-sm shrink-0 bg-[#222] p-4 border-4 border-white shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
              <a href={`mailto:${PIXEL_PORTFOLIO.player.contact.email}`} className="flex items-center gap-3 hover:text-pink-400 transition-colors uppercase">
                <Mail className="w-4 h-4 text-pink-400" /> 
                {PIXEL_PORTFOLIO.player.contact.email}
              </a>
              <div className="flex items-center gap-3 text-white uppercase">
                <Phone className="w-4 h-4 text-pink-400" /> 
                {PIXEL_PORTFOLIO.player.contact.phone}
              </div>
              <div className="flex items-center gap-3 text-white uppercase">
                <MapPin className="w-4 h-4 text-pink-400" /> 
                {PIXEL_PORTFOLIO.player.location}
              </div>
              <a href={`https://${PIXEL_PORTFOLIO.player.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-cyan-400 transition-colors uppercase">
                <ExternalLink className="w-4 h-4 text-cyan-400" /> 
                LinkedIn
              </a>
              <a href={`https://${PIXEL_PORTFOLIO.player.contact.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:text-cyan-400 transition-colors uppercase">
                <ExternalLink className="w-4 h-4 text-cyan-400" /> 
                GitHub
              </a>
            </div>
          </div>
        </header>

        {/* Navigation / Menus */}
        <div className="flex flex-wrap gap-4">
          {(["STATUS", "QUESTS", "LORE"] as TabState[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`font-black uppercase italic text-sm md:text-base px-6 py-4 border-4 transition-all ${
                activeTab === tab 
                  ? "bg-[#39ff14] text-black border-white shadow-[8px_8px_0_0_rgba(255,255,255,0.2)]" 
                  : "bg-[#1a1a1a] text-white border-white/50 hover:border-white hover:text-[#39ff14] shadow-[4px_4px_0_0_rgba(255,255,255,0.1)]"
              }`}
            >
              [{tab}]
            </button>
          ))}
        </div>

        {/* Main Content Area */}
        <motion.main 
          className="border-4 border-white p-6 md:p-8 bg-[#1a1a1a] shadow-[8px_8px_0px_0px_rgba(0,255,255,0.5)] min-h-[500px]"
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "STATUS" && <StatusView />}
          {activeTab === "QUESTS" && <QuestsView />}
          {activeTab === "LORE" && <LoreView />}
        </motion.main>
        
        <footer className="h-16 border-4 border-white bg-[#39ff14] text-black flex items-center justify-between px-8 font-black uppercase shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]">
          <div className="flex items-center gap-2">
            <span className="animate-pulse">●</span>
            <span className="text-sm tracking-tighter">SYSTEM ACTIVE</span>
          </div>
          <div className="text-xs bg-black text-[#39ff14] px-3 py-1">
            VER: 1.0.4
          </div>
        </footer>
      </div>
    </div>
  );
}

function StatusView() {
  return (
    <div className="space-y-8 flex flex-col h-full">
      <div className="flex items-center justify-between mb-6 border-b-4 border-white pb-2 uppercase italic font-black">
        <h2 className="text-xl">Attributes</h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10 flex-grow">
        {PIXEL_PORTFOLIO.skills.map((skillGroup, idx) => (
          <div key={idx} className="space-y-4">
            <h3 className="text-sm font-bold uppercase text-yellow-400">
              &gt; {skillGroup.category}
            </h3>
            <div className="h-4 w-full bg-black border-2 border-white p-[2px] mb-2">
                <div 
                  className={`h-full ${['bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.5)]', 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]', 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]', 'bg-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]', 'bg-[#00ffff] shadow-[0_0_10px_rgba(0,255,255,0.5)]'][idx % 5]}`} 
                  style={{ width: `${Math.floor(Math.random() * 20 + 75)}%` }}
                ></div>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {skillGroup.items.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className="text-[10px] font-bold uppercase bg-[#222] border-2 border-white/50 text-white px-2 py-1 shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function QuestsView() {
  return (
    <div className="space-y-8">
      <div className="h-32 border-4 border-white p-6 bg-[#1a1a1a] shadow-[8px_8px_0px_0px_rgba(57,255,20,0.5)] relative overflow-hidden flex flex-col justify-center mb-8">
        <div className="absolute right-[-20px] top-[-30px] text-[120px] opacity-5 pointer-events-none rotate-12 font-black italic">EXP</div>
        <h2 className="text-3xl font-black uppercase mb-1 italic tracking-tighter text-yellow-400">
          Quest Log
        </h2>
        <p className="text-xs opacity-90 max-w-lg leading-relaxed uppercase tracking-widest text-[#39ff14]">
          Executing high-fidelity solutions
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {PIXEL_PORTFOLIO.quests.map((quest, idx) => (
          <div key={quest.id} className="border-4 border-white p-3 bg-[#222] hover:bg-[#2a2a2a] group cursor-pointer shadow-[inset_0_0_20px_rgba(0,0,0,0.5)]">
            <div className="h-full border-2 border-dashed border-white/20 p-6 relative overflow-hidden">
               <div className="absolute -right-4 -bottom-8 text-8xl opacity-10 group-hover:scale-110 transition-transform">
                  {idx === 0 ? "☀️" : idx === 1 ? "🏠" : "⚡"}
               </div>
              <h3 className="text-2xl font-black uppercase text-white mb-1 relative z-10">{quest.name}</h3>
              <p className="text-sm font-bold uppercase text-cyan-400 mb-4 pb-2 border-b-2 border-white/20 relative z-10">{quest.subtitle}</p>
              
              {quest.link && (
                <a href={quest.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-xs font-bold uppercase text-black bg-[#39ff14] px-3 py-1 mb-4 hover:bg-white transition-colors relative z-10 shadow-[4px_4px_0_0_rgba(255,255,255,0.2)]">
                  <ExternalLink className="w-3 h-3" />
                  Live Preview
                </a>
              )}

              <ul className="space-y-3 relative z-10">
                {quest.points.map((point, pIdx) => (
                  <li key={pIdx} className="text-xs text-gray-300 flex items-start gap-3 uppercase lead">
                    <ChevronRight className="w-4 h-4 text-pink-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed opacity-90">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LoreView() {
  return (
    <div className="space-y-12">
      
      {/* Education */}
      <div>
        <div className="mb-6 border-b-4 border-white pb-2 uppercase italic font-black">
          <h2 className="text-xl">Lore (Education)</h2>
        </div>
        <div className="space-y-4">
          {PIXEL_PORTFOLIO.lore.map((edu, idx) => (
            <div key={idx} className="border-l-8 border-cyan-400 pl-4 bg-[#222] border-y-2 border-r-2 border-white/20 p-4 relative">
              <h3 className="text-sm font-bold uppercase text-yellow-400 mb-1">{edu.title}</h3>
              <p className="text-lg font-black uppercase text-white mb-2">{edu.institution}</p>
              <div className="flex flex-wrap gap-4 mt-2">
                <span className="text-[10px] font-bold uppercase text-cyan-400 bg-black border border-cyan-400 px-2 py-1">
                  {edu.time}
                </span>
                <span className="text-[10px] font-bold uppercase text-[#39ff14] bg-black border border-[#39ff14] px-2 py-1">
                  {edu.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Achievements */}
      <div>
        <div className="mb-6 border-b-4 border-white pb-2 uppercase italic font-black">
          <h2 className="text-xl text-pink-400">Trophies</h2>
        </div>
        <ul className="space-y-3">
          {PIXEL_PORTFOLIO.achievements.map((achieve, idx) => (
            <li key={idx} className="text-sm font-bold uppercase text-gray-300 flex items-center gap-4 p-4 border-2 border-dashed border-white/30 bg-[#222] hover:bg-[#2a2a2a] transition-colors shadow-[inset_0_0_10px_rgba(0,0,0,0.5)]">
              <Award className="w-5 h-5 text-yellow-400 shrink-0" />
              <span>{achieve}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Certificates */}
      <div>
        <div className="mb-6 border-b-4 border-white pb-2 uppercase italic font-black">
          <h2 className="text-xl text-yellow-400">Special Items</h2>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {PIXEL_PORTFOLIO.certificates.map((cert, idx) => (
            <div key={idx} className="p-4 border-4 border-white bg-[#222] hover:bg-[#2a2a2a] transition-colors relative overflow-hidden group">
               <div className="absolute right-[-10px] top-[-10px] text-6xl opacity-5 pb-4 group-hover:scale-110 transition-transform">📜</div>
              <h3 className="text-xs font-black uppercase leading-6 text-[#39ff14] mb-2 tracking-widest border-b-2 border-white/20 pb-2">
                {cert.title}
              </h3>
              <p className="text-[10px] uppercase text-white/70 leading-relaxed font-bold">
                {cert.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}


