import { Box, Code, GitMerge, FileCode2 } from 'lucide-react';

export function CreativeTools() {
  return (
    <div className="flex flex-col gap-6 h-full">
      {/* 3D Pipeline */}
      <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-5 backdrop-blur shadow-2xl flex-1 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-32 h-32 bg-amber-500/10 blur-3xl rounded-full"></div>
        <div className="flex items-center space-x-3 mb-6 relative z-10">
          <Box className="w-5 h-5 text-amber-400" />
          <h2 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">End-to-End Creative</h2>
        </div>
        
        <div className="space-y-4 relative z-10">
          {/* Connecting line */}
          <div className="absolute left-[27px] top-4 bottom-4 w-px bg-slate-800/80"></div>

          <div className="relative pl-14">
            <div className="absolute left-[19px] top-1.5 w-4 h-4 bg-amber-500/20 border border-amber-500/50 rounded-full flex items-center justify-center z-10">
              <div className="w-1.5 h-1.5 bg-amber-400 rounded-full"></div>
            </div>
            <p className="text-[10px] font-bold tracking-wider uppercase text-slate-500 mb-1">Blender AI Console</p>
            <div className="bg-slate-950/80 p-3 rounded-xl border border-slate-800/50 text-xs text-slate-300">
              Procedural Spiral Staircase <span className="text-emerald-400 font-medium ml-2 border border-emerald-500/20 bg-emerald-500/10 px-1.5 py-0.5 rounded">✓ Executed</span>
            </div>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-[19px] top-1.5 w-4 h-4 bg-purple-500/20 border border-purple-500/50 rounded-full flex items-center justify-center z-10 shadow-[0_0_10px_rgba(168,85,247,0.2)]">
              <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-ping absolute"></div>
              <div className="w-1.5 h-1.5 bg-purple-400 rounded-full relative"></div>
            </div>
            <p className="text-[10px] font-bold tracking-wider uppercase text-slate-500 mb-1">ComfyUI (SDXL-Turbo)</p>
            <div className="bg-slate-950/80 p-3 rounded-xl border border-purple-500/20 text-xs text-slate-200 shadow-[0_0_15px_rgba(168,85,247,0.05)]">
              Texture Gen: Lava Crackle <span className="text-purple-400 font-medium ml-2 border border-purple-500/20 bg-purple-500/10 px-1.5 py-0.5 rounded animate-pulse">⏳ Rendering...</span>
            </div>
          </div>

          <div className="relative pl-14">
            <div className="absolute left-[19px] top-1.5 w-4 h-4 bg-slate-800 border border-slate-700 rounded-full flex items-center justify-center z-10">
              <div className="w-1 h-1 bg-slate-600 rounded-full"></div>
            </div>
            <p className="text-[10px] font-bold tracking-wider uppercase text-slate-600 mb-1">Unreal Engine Pipeline</p>
            <div className="bg-slate-950/30 p-3 rounded-xl border border-slate-800/30 text-xs text-slate-500">
              Procedural Lava Flow Material <span className="text-slate-600 font-medium ml-2">Waiting...</span>
            </div>
          </div>
        </div>
      </div>

      {/* CodeRabbit Panel */}
      <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-5 backdrop-blur shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 blur-3xl rounded-full"></div>
        <div className="flex items-center space-x-3 mb-4 relative z-10">
          <GitMerge className="w-5 h-5 text-emerald-400" />
          <h2 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">CodeRabbit PR Auditor</h2>
        </div>
        <div className="flex items-center justify-between bg-slate-950/50 p-3 rounded-xl border border-slate-800/50 relative z-10 hover:border-slate-700 transition-colors cursor-pointer">
          <div className="flex items-center space-x-3">
            <FileCode2 className="w-5 h-5 text-slate-500" />
            <div>
              <p className="text-xs font-medium text-slate-200">PR #402 Analysis</p>
              <p className="text-[10px] text-slate-500 mt-0.5">Piped to DeepSeek-R1-32B</p>
            </div>
          </div>
          <span className="px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase rounded border border-emerald-500/20">Clean</span>
        </div>
      </div>
    </div>
  );
}
