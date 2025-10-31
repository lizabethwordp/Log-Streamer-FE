import React from 'react';
import { BarChart3, Server, AlertCircle, AlertTriangle, Info, Bug, Zap } from 'lucide-react';
import clsx from 'clsx';

const StatCard = ({ icon: Icon, label, value, color = 'text-gray-600' }) => (
  <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-slate-700 rounded-lg">
    <Icon className={clsx('w-5 h-5', color)} />
    <div>
      <p className="text-sm text-gray-600 dark:text-gray-400">{label}</p>
      <p className="text-lg font-semibold text-gray-900 dark:text-white">{value}</p>
    </div>
  </div>
);

const LevelStat = ({ level, count, icon: Icon, color }) => (
  <div className="flex items-center justify-between p-2 hover:bg-gray-50 dark:hover:bg-slate-700 rounded-md transition-colors">
    <div className="flex items-center gap-2">
      <Icon className={clsx('w-4 h-4', color)} />
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
        {level}
      </span>
    </div>
    <span className="text-sm font-semibold text-gray-900 dark:text-white">
      {count}
    </span>
  </div>
);

export const LogStats = ({ stats }) => {
  const levelIcons = {
    error: { icon: AlertCircle, color: 'text-red-500' },
    warn: { icon: AlertTriangle, color: 'text-yellow-500' },
    info: { icon: Info, color: 'text-blue-500' },
    debug: { icon: Bug, color: 'text-gray-500' },
    trace: { icon: Zap, color: 'text-gray-400' }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-6">
      <div className="flex items-center gap-2 mb-4">
        <BarChart3 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Statistics
        </h2>
      </div>

      <div className="space-y-4">
        <StatCard
          icon={BarChart3}
          label="Total Logs"
          value={stats.total.toLocaleString()}
          color="text-blue-600"
        />
        
        <StatCard
          icon={Server}
          label="Services"
          value={stats.services}
          color="text-green-600"
        />

        <div>
          <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Log Levels
          </h3>
          <div className="space-y-1">
            {Object.entries(stats.levels).map(([level, count]) => {
              const levelConfig = levelIcons[level] || levelIcons.info;
              return (
                <LevelStat
                  key={level}
                  level={level}
                  count={count}
                  icon={levelConfig.icon}
                  color={levelConfig.color}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};