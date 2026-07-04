import React, { useEffect, useState } from 'react';
import { Activity, Cpu, Database, Wifi, Zap, Shield } from 'lucide-react';

export const DataPanel: React.FC = () => {
  const [metrics, setMetrics] = useState({
    cpu: 78,
    network: 92,
    security: 100,
    nodes: 1247,
    throughput: 4.2,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(prev => ({
        cpu: Math.min(100, Math.max(40, prev.cpu + (Math.random() - 0.5) * 10)),
        network: Math.min(100, Math.max(60, prev.network + (Math.random() - 0.5) * 8)),
        security: Math.min(100, Math.max(95, prev.security + (Math.random() - 0.5) * 2)),
        nodes: prev.nodes + Math.floor((Math.random() - 0.5) * 5),
        throughput: Math.max(0, prev.throughput + (Math.random() - 0.5) * 0.5),
      }));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const statItems = [
    { icon: Cpu, label: 'CPU LOAD', value: `${metrics.cpu.toFixed(1)}%`, color: 'text-red-400' },
    { icon: Wifi, label: 'NETWORK', value: `${metrics.network.toFixed(1)}%`, color: 'text-cyan-400' },
    { icon: Shield, label: 'SECURITY', value: `${metrics.security.toFixed(1)}%`, color: 'text-emerald-400' },
    { icon: Database, label: 'NODES', value: metrics.nodes.toLocaleString(), color: 'text-amber-400' },
    { icon: Zap, label: 'THROUGHPUT', value: `${metrics.throughput.toFixed(1)} TB/s`, color: 'text-purple-400' },
    { icon: Activity, label: 'STATUS', value: 'ACTIVE', color: 'text-red-400' },
  ];

  return (
    <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end pointer-events-none" style={{ zIndex: 10 }}>
      {/* Left stats */}
      <div className="flex flex-col gap-2">
        {statItems.slice(0, 3).map((item, i) => (
          <div key={i} className="flex items-center gap-3 bg-black/40 backdrop-blur-sm px-4 py-2 rounded border border-white/5">
            <item.icon className={`w-4 h-4 ${item.color}`} />
            <span className="text-[10px] text-gray-400 tracking-widest font-mono">{item.label}</span>
            <span className={`text-sm font-mono font-bold ${item.color}`}>{item.value}</span>
          </div>
        ))}
      </div>

      {/* Center title */}
      <div className="flex flex-col items-center gap-1">
        <div className="text-xs text-cyan-500/60 tracking-[0.3em] font-mono">NEURAL NETWORK</div>
        <div className="text-2xl font-bold text-white/90 tracking-wider font-mono">CORE SYSTEM</div>
        <div className="flex items-center gap-2 mt-1">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span className="text-[10px] text-red-400/70 tracking-widest font-mono">ONLINE</span>
        </div>
      </div>

      {/* Right stats */}
      <div className="flex flex-col gap-2">
        {statItems.slice(3).map((item, i) => (
          <div key={i} className="flex items-center gap-3 bg-black/40 backdrop-blur-sm px-4 py-2 rounded border border-white/5">
            <item.icon className={`w-4 h-4 ${item.color}`} />
            <span className="text-[10px] text-gray-400 tracking-widest font-mono">{item.label}</span>
            <span className={`text-sm font-mono font-bold ${item.color}`}>{item.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
