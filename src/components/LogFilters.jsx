import React from 'react';
import { Search, Filter, Play, Pause, RefreshCw } from 'lucide-react';
import clsx from 'clsx';
import { useServices } from '../hooks/useServices';

export const LogFilters = ({
  filters,
  onFilterChange,
  isStreaming,
  onToggleStreaming,
  onRefresh
}) => {
  const { services, loading, error } = useServices();

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-sm border border-gray-200 dark:border-slate-700 p-6">
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Filter className="w-5 h-5 text-gray-600 dark:text-gray-400" />
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Filters
        </h2>
      </div>

      {/* Filter fields row */}
      <div className="flex justify-between gap-4 mb-6">
        {/* Search */}
        <div className="w-1/4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Search
          </label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search logs..."
              value={filters.keyword}
              onChange={(e) => onFilterChange({ keyword: e.target.value })}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Service */}
        <div className="w-1/4">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Service
          </label>
          <select
            value={filters.service}
            onChange={(e) => onFilterChange({ service: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {services.map((service) => (
              <option key={service.value} value={service.value}>
                {service.label}
              </option>
            ))}
          </select>
        </div>

        {/* Limit */}
        <div className="w-1/6">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Limit
          </label>
          <input
            type="number"
            min={1}
            value={filters.size}
            onChange={(e) => onFilterChange({ size: Number(e.target.value) || 1000 })}
            className="w-full px-3 py-2 border border-gray-300 dark:border-slate-600 rounded-md bg-white dark:bg-slate-900 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="pt-4 border-t border-gray-200 dark:border-slate-600">
        <div className="flex gap-2">
          <button
            onClick={onToggleStreaming}
            className={clsx(
              'flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
              isStreaming
                ? 'bg-red-100 text-red-700 hover:bg-red-200 dark:bg-red-900/20 dark:text-red-400 dark:hover:bg-red-900/30'
                : 'bg-green-100 text-green-700 hover:bg-green-200 dark:bg-green-900/20 dark:text-green-400 dark:hover:bg-green-900/30'
            )}
          >
            {isStreaming ? (
              <>
                <Pause className="w-4 h-4" />
                Stop
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                Stream
              </>
            )}
          </button>
          <button
            onClick={onRefresh}
            className="px-3 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 dark:bg-slate-700 dark:text-gray-300 dark:hover:bg-slate-600 rounded-md transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
