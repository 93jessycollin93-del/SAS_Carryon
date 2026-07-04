import { Network, Server, Zap, Activity } from 'lucide-react';

export function ModelRouter() {
  return (
    <div className="bg-slate-900/50 border border-slate-800/50 rounded-2xl p-5 backdrop-blur shadow-2xl flex flex-col h-full relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl rounded-full"></div>
      
      <div className="flex items-center space-x-3 mb-6 relative z-10">
        <Network className="w-5 h-5 text-indigo-400" />
        <h2 className="text-sm font-semibold text-slate-200 tracking-wider uppercase">Smart Router</h2>
      </div>

      <div className="space-y-4 flex-1 relative z-10">
        
        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800/50 hover:border-slate-700 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-xs text-slate-500 font-mono mb-1">LOCAL FAST</p>
              <h3 className="text-sm font-medium text-slate-200">Llama-3-7B</h3>
            </div>
            <span className="flex items-center space-x-1 px-2 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] uppercase font-bold rounded border border-emerald-500/20">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
              <span>Active</span>
            </span>
          </div>
          <p className="text-xs text-slate-500">Route: Quick Chat / StT</p>
        </div>

        <div className="bg-slate-950/50 rounded-xl p-4 border border-cyan-500/20 hover:border-cyan-500/40 transition-colors relative overflow-hidden shadow-[0_0_15px_rgba(6,182,212,0.05)]">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,1)]"></div>
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-xs text-cyan-500/70 font-mono mb-1">LOCAL HEAVY (19.2GB)</p>
              <h3 className="text-sm font-medium text-slate-100">DeepSeek-R1-32B</h3>
            </div>
            <span className="flex items-center space-x-1 px-2 py-1 bg-cyan-500/10 text-cyan-400 text-[10px] uppercase font-bold rounded border border-cyan-500/20">
              <Activity className="w-3 h-3" />
              <span>Running</span>
            </span>
          </div>
          <p className="text-xs text-slate-400">Route: Deep Reasoning / Code Audit</p>
        </div>

        <div className="bg-slate-950/50 rounded-xl p-4 border border-slate-800/50 hover:border-slate-700 transition-colors">
          <div className="flex justify-between items-start mb-2">
            <div>
              <p className="text-xs text-slate-500 font-mono mb-1">CLOUD FAILOVER</p>
              <h3 className="text-sm font-medium text-slate-200">Claude Opus 4.x</h3>
            </div>
            <span className="flex items-center space-x-1 px-2 py-1 bg-slate-800 text-slate-400 text-[10px] uppercase font-bold rounded border border-slate-700">
              <Zap className="w-3 h-3" />
              <span>Standby API</span>
            </span>
          </div>
          <p className="text-xs text-slate-500">Route: Super Hard Logic</p>
        </div>
      </div>
      
      <div className="mt-6 pt-4 border-t border-slate-800/50 flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-2 text-xs text-slate-400">
          <Server className="w-4 h-4" />
          <span>Ollama :11434 Daemon</span>
        </div>
        <span className="text-[10px] uppercase font-bold tracking-wider text-indigo-400 bg-indigo-400/10 px-2 py-1 border border-indigo-400/20 rounded">Proxy ON</span>
      </div>
    </div>
  );
}
