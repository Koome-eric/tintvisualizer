import { motion } from 'framer-motion';
import { AreaChart, Users, TrendingUp, Sparkles, Sliders, Layers, Calendar, ChevronRight, Activity, ArrowUpRight } from 'lucide-react';
import { mockDashboardStats } from '../data/mockVehicles';

export default function AdminDashboard() {
  const stats = mockDashboardStats;

  return (
    <div className="w-full bg-zinc-950/40 border border-zinc-800/60 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col gap-8">
      
      {/* Dashboard Header */}
      <div className="flex justify-between items-center flex-wrap gap-4 border-b border-zinc-900 pb-4">
        <div className="flex items-center gap-2.5">
          <Activity className="w-5 h-5 text-emerald-400" />
          <div>
            <h2 className="text-lg font-sans font-semibold text-white tracking-wide">Admin Analytics Portal</h2>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider mt-0.5">TintVision Platform Telemetry</p>
          </div>
        </div>

        {/* Live Pulse */}
        <div className="flex items-center gap-1.5 bg-emerald-950/35 border border-emerald-900/30 px-2.5 py-1 rounded-full">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-[10px] font-mono font-medium text-emerald-400">LIVE FEED</span>
        </div>
      </div>

      {/* CORE STATS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Stat 1 */}
        <div className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-900 flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Total Configurations</span>
            <span className="text-3xl font-sans font-bold text-white tracking-tight">{stats.totalConfigurations.toLocaleString()}</span>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5 mt-1">
              <ArrowUpRight className="w-3 h-3" /> +14.8% vs last week
            </span>
          </div>
          <div className="p-2 rounded-lg bg-blue-600/10 border border-blue-500/15">
            <AreaChart className="w-5 h-5 text-blue-400" />
          </div>
        </div>

        {/* Stat 2 */}
        <div className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-900 flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Avg Window VLT Chosen</span>
            <span className="text-3xl font-sans font-bold text-white tracking-tight">{stats.averageTintPercentage}% VLT</span>
            <span className="text-[10px] text-indigo-400 font-mono flex items-center gap-0.5 mt-1">
              <Sliders className="w-3.5 h-3.5" /> High-Privacy Standard
            </span>
          </div>
          <div className="p-2 rounded-lg bg-indigo-600/10 border border-indigo-500/15">
            <Sliders className="w-5 h-5 text-indigo-400" />
          </div>
        </div>

        {/* Stat 3 */}
        <div className="p-4 rounded-xl bg-zinc-900/30 border border-zinc-900 flex justify-between items-start">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Active Platform Users</span>
            <span className="text-3xl font-sans font-bold text-white tracking-tight">419 Users</span>
            <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-0.5 mt-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> 18 online currently
            </span>
          </div>
          <div className="p-2 rounded-lg bg-emerald-600/10 border border-emerald-500/15">
            <Users className="w-5 h-5 text-emerald-400" />
          </div>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-zinc-900 pt-6">
        
        {/* Popular Vehicles Bar Chart */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
            <TrendingUp className="w-4 h-4 text-blue-400" />
            Popular Vehicles Configured
          </h3>

          <div className="flex flex-col gap-3.5 mt-2">
            {stats.popularVehicles.map((vehicle, idx) => (
              <div key={vehicle.name} className="flex flex-col gap-1.5">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-300 font-medium font-sans">
                    {idx + 1}. {vehicle.name}
                  </span>
                  <span className="text-zinc-500 font-mono">
                    {vehicle.count} builds ({vehicle.percentage}%)
                  </span>
                </div>
                {/* Horizontal Progress bar */}
                <div className="w-full h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${vehicle.percentage * 3}%` }} // Multiply to scale visually
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className="h-full bg-linear-to-r from-blue-600 to-indigo-500 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Most Used Tint VLT Percentages */}
        <div className="flex flex-col gap-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-400" />
            Most Requested Tint VLT Levels
          </h3>

          <div className="flex flex-col gap-3 mt-2 bg-zinc-900/15 p-3 rounded-xl border border-zinc-900">
            {stats.mostUsedTintLevels.map((tint) => (
              <div key={tint.vlt} className="flex items-center gap-4 py-1.5 border-b border-zinc-900/50 last:border-0">
                {/* Visual Swatch representing glass density */}
                <div className={`w-6 h-6 rounded-md border border-zinc-800 shrink-0 ${tint.colorClass}`} />
                
                <div className="flex-1 flex justify-between items-center text-xs">
                  <span className="text-zinc-300 font-sans font-medium">{tint.vlt}</span>
                  <span className="text-blue-400 font-mono font-semibold">{tint.percentage}% of builds</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* RECENT CONFIGURATIONS LOGGER TABLE */}
      <div className="border-t border-zinc-900 pt-6 flex flex-col gap-4">
        <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-emerald-400" />
          Recent Specifications Log (Live Database Sync)
        </h3>

        <div className="overflow-x-auto w-full border border-zinc-900 rounded-xl bg-zinc-900/15">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-zinc-900 bg-zinc-900/40 text-zinc-500 font-mono uppercase tracking-wider">
                <th className="p-3">User</th>
                <th className="p-3">Action</th>
                <th className="p-3">Vehicle Spec</th>
                <th className="p-3">Tint Spec</th>
                <th className="p-3 text-right">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentActivity.map((act) => (
                <tr key={act.id} className="border-b border-zinc-900/50 last:border-0 hover:bg-zinc-900/20 transition-colors">
                  <td className="p-3 font-semibold text-zinc-300">{act.user}</td>
                  <td className="p-3 text-zinc-400 font-mono">{act.action}</td>
                  <td className="p-3 text-zinc-300 font-sans">{act.vehicle}</td>
                  <td className="p-3 text-blue-400 font-mono font-medium">{act.tint}</td>
                  <td className="p-3 text-zinc-500 text-right font-mono">{act.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
