import { motion } from 'motion/react';
import { Eye, Activity, Orbit, Share2, BrainCircuit, Mic, Volume2 } from 'lucide-react';
import { useState } from 'react';

export function JackyPrism() {
  const [isListening, setIsListening] = useState(false);

  return (
    <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-8 backdrop-blur shadow-2xl flex flex-col items-center justify-center relative overflow-hidden h-[450px]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-900/20 via-slate-950/0 to-slate-950/0"></div>
      
      {/* Voice Interface */}
      <div className="absolute top-4 right-4 flex items-center space-x-2 bg-slate-950/80 p-2 rounded-xl border border-slate-800/50 z-10">
        <div className="flex flex-col items-end mr-2">
          <span className="text-[10px] text-slate-400 font-mono tracking-wider">whisper.cpp</span>
          <span className="text-[9px] text-slate-600 font-mono tracking-wider">Piper TTS</span>
        </div>
        <button 
          onClick={() => setIsListening(!isListening)}
          className={`p-2 rounded-lg transition-all ${isListening ? 'bg-red-500/20 text-red-400 border border-red-500/50 animate-pulse' : 'bg-slate-800 text-slate-400 border border-slate-700 hover:text-cyan-400'}`}
        >
          <Mic className="w-5 h-5" />
        </button>
      </div>

      {/* Title */}
      <div className="absolute top-6 left-6 z-10">
        <h2 className="text-lg font-bold text-slate-200 tracking-widest uppercase">Jacky Prism <span className="text-cyan-500">v3</span></h2>
        <p className="text-[10px] text-cyan-400/80 font-mono tracking-widest mt-1">DUAL-RING ESOTERIC UI</p>
      </div>
      
      {/* The Prism Rings */}
      <div className="relative w-[280px] h-[280px] flex items-center justify-center z-0 mt-8">
        
        {/* Outer Halo */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute w-full h-full rounded-full border border-slate-700/50 border-dashed"
        >
          {/* Tool Nodes */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 border border-cyan-500/50 rounded-full flex items-center justify-center text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)] group cursor-pointer hover:scale-110 transition-transform">
            <Eye className="w-4 h-4" />
            <div className="absolute -top-8 bg-slate-800 border border-cyan-500/30 text-cyan-300 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none tracking-widest uppercase">LLaVA-1.6 Vision</div>
          </div>
          
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-10 h-10 bg-slate-900 border border-emerald-500/50 rounded-full flex items-center justify-center text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)] group cursor-pointer hover:scale-110 transition-transform">
            <Activity className="w-4 h-4" />
            <div className="absolute -bottom-8 bg-slate-800 border border-emerald-500/30 text-emerald-300 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none tracking-widest uppercase">PubMed RAG</div>
          </div>

          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 border border-amber-500/50 rounded-full flex items-center justify-center text-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)] group cursor-pointer hover:scale-110 transition-transform">
            <Orbit className="w-4 h-4" />
            <div className="absolute -left-32 bg-slate-800 border border-amber-500/30 text-amber-300 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none tracking-widest uppercase">Blender Gen</div>
          </div>

          <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-slate-900 border border-purple-500/50 rounded-full flex items-center justify-center text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)] group cursor-pointer hover:scale-110 transition-transform">
            <Share2 className="w-4 h-4" />
            <div className="absolute -right-32 bg-slate-800 border border-purple-500/30 text-purple-300 text-[10px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity pointer-events-none tracking-widest uppercase">Knowledge Graph</div>
          </div>
        </motion.div>

        {/* Inner Ring */}
        <motion.div 
          animate={{ rotate: -360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[200px] h-[200px] rounded-full border-2 border-slate-800 border-t-cyan-500/80 border-b-cyan-500/80 opacity-60"
        />

        {/* Core */}
        <div className="relative w-28 h-28 bg-slate-900 rounded-full border border-slate-700 shadow-[0_0_30px_rgba(0,0,0,0.8)] flex items-center justify-center group cursor-pointer">
          <div className="absolute inset-0 bg-cyan-500/10 rounded-full animate-ping opacity-20"></div>
          <BrainCircuit className="w-10 h-10 text-cyan-400 group-hover:scale-110 transition-transform" />
          <div className="absolute inset-0 rounded-full border border-cyan-500/20 scale-110 opacity-0 group-hover:opacity-100 transition-opacity animate-spin" style={{ animationDuration: '3s' }}></div>
        </div>
        
      </div>
      
      {/* Interaction Input */}
      <div className="w-full max-w-md mt-auto relative z-10">
        <input 
          type="text" 
          placeholder={isListening ? "Listening via whisper.cpp..." : "Message DeepSeek-R1-32B..."}
          disabled={isListening}
          className="w-full bg-slate-950/80 border border-slate-700/50 rounded-xl pl-4 pr-10 py-3 text-sm text-slate-200 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all placeholder-slate-500 disabled:opacity-50 shadow-inner"
        />
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center space-x-2">
           <Volume2 className={`w-4 h-4 ${isListening ? 'text-cyan-400' : 'text-slate-600'}`} />
        </div>
      </div>

    </div>
  );
}
