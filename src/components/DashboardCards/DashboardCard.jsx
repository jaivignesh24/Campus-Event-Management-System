import React from 'react';
import { TrendingUp } from 'lucide-react';

const DashboardCard = ({ title, value, change, color }) => {
  const colorMap = {
    primary: 'from-purple-500/20 to-indigo-500/20 text-purple-400',
    blue: 'from-blue-500/20 to-cyan-500/20 text-blue-400',
    cyan: 'from-cyan-500/20 to-teal-500/20 text-cyan-400',
    purple: 'from-fuchsia-500/20 to-purple-500/20 text-fuchsia-400',
  };

  return (
    <div className={`glass-card p-6 border-white/5 relative overflow-hidden group`}>
      <div className={`absolute inset-0 bg-gradient-to-br ${colorMap[color]} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
      <div className="relative z-10">
        <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
        <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">{value}</h3>
        <div className="flex items-center gap-2 text-xs font-semibold">
          <span className="flex items-center gap-1 text-green-400 p-1 rounded-md bg-green-400/10">
            <TrendingUp size={12} /> {change}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
