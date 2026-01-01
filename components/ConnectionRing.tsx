import React from 'react';
import { ConnectionState } from '../types';
import { RefreshCw, Power, Globe, Activity, ShieldCheck, MapPin } from 'lucide-react';

interface ConnectionRingProps {
  status: ConnectionState;
  duration: number;
  onToggle: () => void;
  ipAddress?: string;
  ping?: number;
  locationName?: string;
}

const ConnectionRing: React.FC<ConnectionRingProps> = ({ 
  status, 
  duration, 
  onToggle, 
  ipAddress = '192.168.254.102', 
  ping = 0,
  locationName = 'Auto Selection'
}) => {
  const getRingColor = () => {
    switch (status) {
      case 'connected': return 'stroke-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.8)]';
      case 'connecting': return 'stroke-amber-400 drop-shadow-[0_0_10px_rgba(251,191,36,0.8)]';
      case 'disconnecting': return 'stroke-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.8)]';
      default: return 'stroke-slate-700';
    }
  };

  const getButtonGradient = () => {
    switch (status) {
      case 'connected': return 'bg-gradient-to-br from-emerald-400 to-emerald-600 shadow-[0_0_40px_rgba(16,185,129,0.4)] scale-105';
      case 'connecting': return 'bg-gradient-to-br from-amber-400 to-amber-600 shadow-[0_0_30px_rgba(251,191,36,0.4)] cursor-wait';
      case 'disconnecting': return 'bg-gradient-to-br from-rose-500 to-rose-700 cursor-wait';
      default: return 'bg-gradient-to-br from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700 active:scale-95 shadow-2xl';
    }
  };

  const isConnected = status === 'connected';

  return (
    <div className="relative flex flex-col items-center justify-center my-6">
      {/* Outer Glow Ring Background */}
      <div className={`absolute w-80 h-80 rounded-full transition-all duration-1000 opacity-20 blur-[90px] ${
        status === 'connected' ? 'bg-emerald-500 scale-110' : 
        status === 'connecting' ? 'bg-amber-500 animate-pulse' : 'bg-transparent'
      }`} />
      
      {/* Inner Glow */}
      <div className={`absolute w-60 h-60 rounded-full transition-all duration-700 opacity-10 blur-[40px] ${
        status === 'connected' ? 'bg-emerald-400' : 'bg-transparent'
      }`} />

      {/* SVG Connection Ring */}
      <div className="relative w-64 h-64 z-10">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="2"
            fill="transparent"
            className="text-slate-800/50"
          />
          <circle
            cx="128"
            cy="128"
            r="120"
            stroke="currentColor"
            strokeWidth="4"
            fill="transparent"
            strokeDasharray={753}
            strokeDashoffset={status === 'connected' ? 0 : 753}
            strokeLinecap="round"
            className={`transition-all duration-[1500ms] ease-out ${getRingColor()}`}
          />
        </svg>

        {/* Center Toggle Button */}
        <div className="absolute inset-0 flex items-center justify-center">
          <button
            onClick={onToggle}
            disabled={status === 'connecting' || status === 'disconnecting'}
            className={`w-40 h-40 rounded-full flex items-center justify-center transition-all duration-500 border-4 border-slate-900/50 z-20 overflow-hidden relative group ${getButtonGradient()}`}
          >
            {/* Specular highlight */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/20 to-transparent opacity-50 pointer-events-none rounded-full" />
            
            <div className="text-white drop-shadow-md relative z-10">
              {status === 'connecting' || status === 'disconnecting' ? (
                <RefreshCw size={56} className="animate-spin opacity-90" />
              ) : (
                <Power size={56} className={`transition-all duration-300 ${isConnected ? 'text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.7)]' : 'text-slate-300 group-hover:text-white'}`} />
              )}
            </div>
          </button>
        </div>
      </div>

      {/* Status Indicators Area */}
      <div className="mt-8 text-center z-10 w-full max-w-[320px] page-transition">
        <div className="flex flex-col items-center justify-center gap-1 mb-2">
          <h2 className={`text-xl font-black tracking-tight transition-colors duration-500 flex items-center gap-2 uppercase ${
            status === 'connected' ? 'text-emerald-400 drop-shadow-md' : 
            status === 'connecting' ? 'text-amber-400' : 
            status === 'disconnecting' ? 'text-rose-400' : 'text-slate-400'
          }`}>
             {status === 'connected' && <ShieldCheck size={18} className="animate-in zoom-in spin-in-90 duration-300" />}
            {status === 'connected' ? 'Secure Connection' : 
             status === 'connecting' ? 'Establishing...' : 
             status === 'disconnecting' ? 'Terminating...' : 'Disconnected'}
          </h2>
          
          <div className={`text-4xl font-mono font-bold tracking-tighter transition-all duration-300 ${isConnected ? 'text-slate-100 drop-shadow-lg' : 'text-slate-700'}`}>
             {duration > 0 ? new Date(duration * 1000).toISOString().substr(11, 8) : '00:00:00'}
          </div>
        </div>

        {/* Dynamic Detailed Stats Cards */}
        <div className={`grid grid-cols-2 gap-3 mt-6 transition-all duration-700 transform ${isConnected ? 'opacity-100 translate-y-0' : 'opacity-40 translate-y-2 grayscale'}`}>
            <div className="glass-panel bg-slate-800/30 rounded-2xl p-3 flex flex-col items-center border-slate-700/30 hover:bg-slate-800/50 transition-colors shadow-lg">
                <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1.5">
                    <Globe size={10} className="text-violet-500" />
                    Public IP
                </div>
                <div className="text-xs font-mono font-bold text-slate-200 tracking-tight">
                    {isConnected ? ipAddress : '---.---.---.---'}
                </div>
            </div>
            <div className="glass-panel bg-slate-800/30 rounded-2xl p-3 flex flex-col items-center border-slate-700/30 hover:bg-slate-800/50 transition-colors shadow-lg">
                <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-black uppercase tracking-widest mb-1.5">
                    <Activity size={10} className="text-emerald-500" />
                    Latency
                </div>
                <div className="text-xs font-mono font-bold text-slate-200 tracking-tight">
                    {isConnected ? `${ping} ms` : '-- ms'}
                </div>
            </div>
        </div>

        <div className="flex items-center justify-center gap-2 mt-6 text-[10px] font-bold text-slate-500 uppercase tracking-widest bg-slate-900/30 py-1.5 px-4 rounded-full border border-white/5 mx-auto w-max backdrop-blur-sm shadow-inner">
          <MapPin size={10} />
          {isConnected ? locationName.toUpperCase() : 'NO SERVER CONNECTED'}
        </div>
      </div>
    </div>
  );
};

export default ConnectionRing;