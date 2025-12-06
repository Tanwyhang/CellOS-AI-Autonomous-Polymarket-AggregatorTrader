"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import PixelBlast from '@/components/PixelBlast';
import { useAICore, CellStrategy, RiskLevel } from '@/context/AICoreContext';
import { Shield, Terminal, Activity, AlertOctagon, Zap, Plus, Cpu, Settings, X, Check } from 'lucide-react';
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose
} from '@/components/ui/dialog';

// --- Internal Components ---

const CreateCellDialog = ({ onCreate }: { onCreate: (name: string, strategy: CellStrategy) => void }) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [risk, setRisk] = useState<RiskLevel>("MODERATE");
  const [topics, setTopics] = useState("");
  const [desc, setDesc] = useState("");

  const loadPreset = () => {
    setName("Alpha Clone");
    setRisk("MODERATE");
    setTopics("US Election, Fed Rates, Top 10 Crypto");
    setDesc("Balanced approach maximizing versatility. Mixes high-confidence political bets with low-risk arbitrage.");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCreate(name, {
      riskLevel: risk,
      focusTopics: topics.split(',').map(t => t.trim()).filter(Boolean),
      description: desc
    });
    setOpen(false); // Close modal on success
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
          <button
            className="w-full py-3 border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/30 hover-flash flex items-center justify-center gap-2 text-xs font-bold tracking-widest text-gray-400 hover:text-white"
          >
            <Plus className="w-4 h-4" /> DEPLOY CELL
          </button>
      </DialogTrigger>
      <DialogContent className="bg-surface border-white/10 text-white sm:max-w-md">
        <DialogHeader>
          <div className="flex justify-between items-center">
            <DialogTitle className="flex items-center gap-2">
               <Cpu className="w-5 h-5 text-poly" /> DEPLOY NEW CELL
            </DialogTitle>
             <button
              type="button"
              onClick={loadPreset}
              className="text-[10px] bg-poly/10 text-poly border border-poly/20 px-2 py-1 hover:bg-poly/20 transition-colors tracking-wider mr-8"
            >
              USE ALPHA
            </button>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6 mt-4">
          <div className="space-y-2">
            <label className="text-xs text-gray-500 tracking-widest">CELL IDENTITY</label>
            <input
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-midnight border border-white/10 p-3 text-white focus:border-poly outline-none transition-colors placeholder:text-gray-700 font-mono text-sm"
              placeholder="e.g., Theta Node, Trump Hedge"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs text-gray-500 tracking-widest">RISK PROFILE</label>
            <div className="grid grid-cols-4 gap-2">
              {(['LOW', 'MODERATE', 'HIGH', 'DEGEN'] as RiskLevel[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRisk(r)}
                  className={`text-xs py-2 border transition-all ${
                    risk === r
                      ? 'bg-poly text-white border-poly'
                      : 'bg-white/5 text-gray-400 border-white/10 hover:border-white/30'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs text-gray-500 tracking-widest">FOCUS TOPICS (Comma Sep)</label>
            <input
              value={topics}
              onChange={(e) => setTopics(e.target.value)}
              className="w-full bg-midnight border border-white/10 p-3 text-white focus:border-poly outline-none transition-colors placeholder:text-gray-700 font-mono text-sm"
              placeholder="e.g., Inflation, Elon Musk, Rate Cuts"
            />
          </div>

           <div className="space-y-2">
            <label className="text-xs text-gray-500 tracking-widest">STRATEGY DESCRIPTION</label>
            <textarea
              value={desc}
              onChange={(e) => setDesc(e.target.value)}
              className="w-full bg-midnight border border-white/10 p-3 text-white focus:border-poly outline-none transition-colors placeholder:text-gray-700 font-mono text-sm h-20 resize-none"
              placeholder="Describe the agent's behavior..."
            />
          </div>

          <button type="submit" className="w-full bg-white text-midnight hover:bg-[#4F46E5] hover:text-white font-bold py-4 hover-flash text-sm tracking-wide">
             INITIALIZE CELL
          </button>
        </form>
      </DialogContent>
    </Dialog>
  );
};
// --- Delete Cell Dialog ---

const DeleteCellDialog = ({ 
  activeCell, 
  onDelete 
}: { 
  activeCell: { id: string; name: string }; 
  onDelete: (id: string) => void;
}) => {
  const [open, setOpen] = useState(false);

  const handleDelete = () => {
    onDelete(activeCell.id);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <button className="text-xs bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-4 py-2 hover-flash flex items-center gap-2">
           <X className="w-3 h-3" /> DELETE
        </button>
      </DialogTrigger>
      <DialogContent className="bg-surface border-white/10 text-white">
         <DialogHeader>
           <DialogTitle>Decommission Cell Integrity?</DialogTitle>
           <DialogDescription>
             This will permanently delete "{activeCell.name}" and any associated execution logs. Funds must be withdrawn manually from the Safe vault before proceeding.
           </DialogDescription>
         </DialogHeader>
         <DialogFooter>
           <DialogClose asChild>
             <button className="px-4 py-2 text-xs hover:bg-white/5">CANCEL</button>
           </DialogClose>
           <button
             onClick={handleDelete}
             className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 text-xs font-bold"
           >
             CONFIRM DELETION
           </button>
         </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

// ... inside DashboardPage

export default function DashboardPage() {
  const { cells, activeCell, activeCellId, switchCell, createCell, updateCellStatus, deleteCell } = useAICore();

  // Fallback if no cell selected (shouldn't happen with init state)
  if (!activeCell) return null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'SCANNING': return 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.5)]';
      case 'ACTIVE': return 'bg-poly shadow-[0_0_15px_rgba(46,124,246,0.6)]';
      case 'PAUSED': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="relative w-full min-h-screen bg-midnight text-white overflow-hidden font-mono selection:bg-poly selection:text-white flex">
      {/* Background */}
      <div className="absolute inset-0 z-0">
         <PixelBlast
          variant="square"
          pixelSize={4}
          color="#acb1ff"
          patternScale={1}
          patternDensity={0.5}
          speed={1}
          pixelSizeJitter={0.5}
        />
      </div>

      {/* Sidebar Navigation */}
      <aside className="relative z-20 w-64 shrink-0 border-r border-white/10 bg-midnight/80 backdrop-blur-xl flex flex-col">
        <div className="p-6 border-b border-white/10">
          <Link href="/" className="block mb-6 group">
            <h1 className="text-xl font-bold tracking-tighter group-hover:text-white/80 transition-colors">
              CELL OS <span className="text-poly text-xs group-hover:text-poly/80">v4.2</span>
            </h1>
          </Link>

          <CreateCellDialog onCreate={createCell} />
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-2">
          {cells.map(cell => (
            <button
              key={cell.id}
              onClick={() => switchCell(cell.id)}
              className={`w-full text-left p-4 border transition-all hover-flash group relative overflow-hidden ${
                activeCellId === cell.id
                  ? 'bg-white/10 border-poly text-white shadow-[inset_4px_0_0_0_#2E7CF6]'
                  : 'bg-transparent border-white/5 text-gray-500 hover:bg-white/5 hover:text-gray-300'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                <span className="font-bold text-sm tracking-wide">{cell.name}</span>
                {activeCellId === cell.id && <Activity className="w-3 h-3 text-poly animate-pulse" />}
              </div>
              <div className="text-[10px] uppercase tracking-widest opacity-60 flex gap-2">
                 <span>{cell.status}</span>
                 <span>•</span>
                 <span>${cell.balance.toLocaleString('en-US', { compactDisplay: 'short', notation: 'compact' })}</span>
              </div>
            </button>
          ))}
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow p-4 md:p-8 flex flex-col gap-6 overflow-y-auto">

        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 backdrop-blur-xl bg-surface/30 border border-white/5 p-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <div className={`w-3 h-3 animate-pulse ${getStatusColor(activeCell.status)}`} />
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white">{activeCell.name}</h2>
              <div className="flex items-center gap-3 text-xs text-gray-400 mt-1">
                <span className="bg-white/10 px-2 py-0.5 text-white">{activeCell.strategy.riskLevel} RISK</span>
                {activeCell.strategy.focusTopics.map(t => (
                  <span key={t} className="text-poly">#{t}</span>
                ))}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-xs tracking-widest text-gray-400">
             <span className="flex items-center gap-2">
               <Shield className="w-3 h-3" /> SAFE: <span className="text-emerald-400 font-bold font-mono">{activeCell.id.slice(0,8).toUpperCase()}...</span>
             </span>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 flex-grow">

          {/* Vault Card */}
          <div className="md:col-span-4 flex flex-col backdrop-blur-xl bg-surface/40 border border-white/5 p-6 md:p-8 hover:border-poly/30 hover-flash group">
             <div className="flex items-center justify-between mb-8">
               <h2 className="text-sm text-gray-400 flex items-center gap-2">
                 <Shield className="w-4 h-4" /> CELL VAULT
               </h2>
               <Settings className="w-4 h-4 text-gray-600 hover:text-white cursor-pointer transition-colors" />
             </div>

             <div className="mt-auto mb-8">
               <div className="text-xs text-gray-500 mb-1">TOTAL LIQUIDITY</div>
               <div className="text-4xl md:text-5xl font-bold tracking-tighter text-white tabular-nums">
                 ${activeCell.balance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
               </div>
             </div>

             <button className="w-full mt-4 bg-white text-midnight hover:bg-[#4F46E5] hover:text-white font-bold py-4 hover-flash flex items-center justify-center gap-2 text-sm tracking-wide">
               <Zap className="w-4 h-4" /> DEPOSIT FUNDS
             </button>
          </div>

          {/* Strategy / Info Card */}
           <div className="md:col-span-8 flex flex-col backdrop-blur-xl bg-surface/40 border border-white/5 p-6 md:p-8 relative">
             <div className="flex items-center gap-2 mb-4 text-sm text-gray-400">
               <Cpu className="w-4 h-4" /> STRATEGY DIRECTIVE
             </div>
             <p className="text-lg text-gray-300 font-light leading-relaxed">
               &quot;{activeCell.strategy.description || "No description provided."}&quot;
             </p>
             <div className="mt-6 pt-6 border-t border-white/5 grid grid-cols-3 gap-4">
                 <div>
                    <div className="text-[10px] text-gray-500 tracking-widest mb-1">REQ. CONFIRMATION</div>
                    <div className="text-sm">Human in Loop</div>
                 </div>
                 <div>
                    <div className="text-[10px] text-gray-500 tracking-widest mb-1">MAX DRAWDOWN</div>
                    <div className="text-sm text-red-400">15.0%</div>
                 </div>
                 <div>
                    <div className="text-[10px] text-gray-500 tracking-widest mb-1">AVG. HOLD TIME</div>
                    <div className="text-sm">48 Hours</div>
                 </div>
             </div>
           </div>


          {/* Terminal Feed */}
          <div className="md:col-span-8 md:col-start-5 flex flex-col backdrop-blur-xl bg-surface/40 border border-white/5 p-6 md:p-8 overflow-hidden relative min-h-[300px]">
            <div className="flex items-center justify-between mb-6 z-10">
               <h2 className="text-sm text-gray-400 flex items-center gap-2">
                 <Terminal className="w-4 h-4" /> NEURAL FEED
               </h2>
               <div className="flex gap-1.5">
                 <div className="w-2 h-2 bg-red-500/20" />
                 <div className="w-2 h-2 bg-yellow-500/20" />
                 <div className="w-2 h-2 bg-green-500/20" />
               </div>
            </div>

            <div className="flex-grow overflow-y-auto space-y-3 font-mono text-sm h-[200px] md:h-auto scrollbar-hideMask z-10">
              {activeCell.logs.length === 0 ? (
                <div className="text-gray-600 italic">Initializing neural link...</div>
              ) : (
                activeCell.logs.map((log, i) => (
                  <div key={i} className="border-l-2 border-white/5 pl-3 py-0.5 opacity-80 hover:opacity-100 hover:border-poly hover-flash">
                    {log.includes('DATA') ? (
                      <span className="text-cyan-400">{log}</span>
                    ) : log.includes('EXEC') || log.includes('WARN') ? (
                      <span className="text-poly font-bold">{log}</span>
                    ) : (
                      <span className="text-gray-300">{log}</span>
                    )}
                  </div>
                ))
              )}
            </div>
             {/* Visual Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-poly/5 blur-[100px] pointer-events-none" />
          </div>

          {/* Trade Analysis & Controls */}
          <div className="md:col-span-12 backdrop-blur-xl bg-surface/40 border border-white/5 p-6 md:p-8">
             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <h2 className="text-sm text-gray-400 flex items-center gap-2">
                  <Activity className="w-4 h-4" /> LIVE POSITIONS
                </h2>
                <div className="flex gap-3">
                   {activeCell.status === 'PAUSED' ? (
                     <button
                       onClick={() => updateCellStatus(activeCell.id, 'SCANNING')}
                       className="text-xs bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-500 border border-emerald-500/20 px-4 py-2 hover-flash flex items-center gap-2"
                     >
                        <Zap className="w-3 h-3" /> ACTIVATE CELL
                     </button>
                   ) : (
                     <button
                       onClick={() => updateCellStatus(activeCell.id, 'PAUSED')}
                       className="text-xs bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-500 border border-yellow-500/20 px-4 py-2 hover-flash flex items-center gap-2"
                     >
                        <Activity className="w-3 h-3" /> DEACTIVATE CELL
                     </button>
                   )}

                   <DeleteCellDialog activeCell={activeCell} onDelete={deleteCell} />
                </div>
             </div>

             <div className="overflow-x-auto">
               <table className="w-full text-left text-sm">
                 <thead>
                   <tr className="border-b border-white/5 text-gray-500">
                     <th className="pb-4 font-normal">MARKET</th>
                     <th className="pb-4 font-normal">OUTCOME</th>
                     <th className="pb-4 font-normal text-right">SIZE</th>
                     <th className="pb-4 font-normal text-right">ENTRY</th>
                     <th className="pb-4 font-normal text-right">ROI</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                   {activeCell.positions.length === 0 ? (
                     <tr>
                       <td colSpan={5} className="py-8 text-center text-gray-500 italic">
                         No active positions. Deploy capital to begin.
                       </td>
                     </tr>
                   ) : (
                     activeCell.positions.map((pos) => {
                       const roi = ((pos.currentPrice - pos.entry) / pos.entry) * 100;
                       return (
                         <tr key={pos.id} className="group hover:bg-white/5 hover-flash">
                           <td className="py-4 text-white">{pos.market}</td>
                           <td className="py-4 text-poly font-bold">{pos.outcome}</td>
                           <td className="py-4 text-right text-gray-300">
                             ${pos.size.toLocaleString()}
                           </td>
                           <td className="py-4 text-right text-gray-300">{pos.entry}¢</td>
                           <td className={`py-4 text-right ${roi >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                             {roi >= 0 ? '+' : ''}{roi.toFixed(1)}%
                           </td>
                         </tr>
                       );
                     })
                   )}
                 </tbody>
               </table>
             </div>
          </div>

        </div>
      </main>
    </div>
  );
}
