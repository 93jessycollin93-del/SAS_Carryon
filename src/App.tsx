/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { initAuth, googleSignIn, logout } from './auth';
import { User } from 'firebase/auth';
import { Cpu, LogOut } from 'lucide-react';

import { ModelRouter } from './components/ModelRouter';
import { JackyPrism } from './components/JackyPrism';
import { CreativeTools } from './components/CreativeTools';
import { ExportModule } from './components/ExportModule';

export default function App() {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = initAuth(
      (u, t) => {
        setUser(u);
        setToken(t);
      },
      () => {
        setUser(null);
        setToken(null);
      }
    );
    return () => unsubscribe();
  }, []);

  const handleLogin = async () => {
    try {
      const result = await googleSignIn();
      if (result) {
        setToken(result.accessToken);
        setUser(result.user);
      }
    } catch (err) {
      console.error('Login failed:', err);
    }
  };
  
  const handleLogout = async () => {
    await logout();
    setUser(null);
    setToken(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col h-screen overflow-hidden selection:bg-cyan-500/30">
      {/* Header */}
      <header className="flex-none px-6 py-4 flex justify-between items-center border-b border-slate-800/50 bg-slate-950/80 backdrop-blur z-20">
        <div className="flex items-center space-x-3">
           <div className="w-10 h-10 bg-cyan-950/50 rounded-lg border border-cyan-800/50 flex items-center justify-center">
             <Cpu className="text-cyan-400 w-5 h-5" />
           </div>
           <h1 className="text-xl font-bold tracking-widest text-slate-100 uppercase">Hybrid Research Studio <span className="text-cyan-500 font-mono text-sm ml-2 border border-cyan-900/50 px-2 py-0.5 rounded tracking-normal">v3.0</span></h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-4 bg-slate-900 border border-slate-800 rounded-full pl-4 pr-1.5 py-1.5 shadow-sm">
              <span className="text-xs font-medium text-slate-400 tracking-wide">{user.email}</span>
              <button 
                onClick={handleLogout}
                className="p-1.5 text-slate-500 hover:text-cyan-400 hover:bg-slate-800 rounded-full transition-colors"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button onClick={handleLogin} className="text-[10px] uppercase font-bold tracking-wider bg-slate-800 hover:bg-slate-700 text-slate-200 px-4 py-2 rounded-lg transition-colors border border-slate-700">
              Connect Google Account
            </button>
          )}
        </div>
      </header>

      {/* Main Grid */}
      <div className="flex-1 overflow-auto p-4 lg:p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 max-w-[1600px] mx-auto h-full">
          
          {/* Left Column */}
          <div className="xl:col-span-3 flex flex-col gap-6">
            <ModelRouter />
          </div>

          {/* Center Column */}
          <div className="xl:col-span-6 flex flex-col gap-6">
            <JackyPrism />
            <ExportModule token={token} user={user} onLogin={handleLogin} />
          </div>

          {/* Right Column */}
          <div className="xl:col-span-3 flex flex-col gap-6">
            <CreativeTools />
          </div>

        </div>
      </div>
    </div>
  );
}