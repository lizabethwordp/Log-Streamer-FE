import React, { useState, useMemo } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { LogFilters } from './LogFilters';
import { LogStats } from './LogStats';
import { LogList } from './LogList';
import { useLogs } from '../hooks/useLogs';
import logoSvg from "../assets/etz.png";

const DEFAULT_LIMIT = 1000;

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

const LogViewerContent = () => {
  const [contentFilters, setContentFilters] = useState({
    level: '',
    service: '',
    search: '',
  });

  const [pagination, setPagination] = useState({
    limit: DEFAULT_LIMIT,
    offset: 0,
  });

  const [isLogPanelExpanded, setIsLogPanelExpanded] = useState(false);

  const finalFilters = useMemo(() => ({
    ...contentFilters,
    ...pagination,
  }), [contentFilters, pagination]);

  const { logs, isLoading, error, isStreaming, toggleStreaming, refreshLogs } = useLogs(finalFilters);

  const normalizedLogs = useMemo(() => {
    const ansiRegex =
      /[\u001b\u009b][[()#;?]*(?:[0-9]{1,4}(?:;[0-9]{0,4})*)?[0-9A-ORZcf-nqry=><]/g;

    const logsArray = Array.isArray(logs) ? logs : []; 
    
    const cleanedLogs = logsArray.map((log) => {
      let message = log.message.replace(ansiRegex, "");

      try {
        const parsedOuter = JSON.parse(message);
        if (parsedOuter.log) {
          message = parsedOuter.log;
        }

        if (typeof message === "string") {
          const jsonStartIndex = message.indexOf("{");
          if (jsonStartIndex > -1) {
            const jsonEndIndex = message.lastIndexOf("}") + 1;
            if (jsonEndIndex > jsonStartIndex) {
              const jsonString = message.substring(jsonStartIndex, jsonEndIndex);
              try {
                const parsedInner = JSON.parse(jsonString);
                if (parsedInner.message || parsedInner.error) {
                  message = parsedInner.message || parsedInner.error;
                } else {
                  const prefix = message.substring(0, jsonStartIndex).trim();
                  const jsonContent = JSON.stringify(parsedInner, null, 2);
                  message = prefix
                    ? `${prefix}\n${jsonContent}`
                    : jsonContent;
                }
              } catch {}
            }
          }
        }
      } catch {}

      return { ...log, message: message.trim() };
    });

    if (cleanedLogs.length === 0) return [];

    const mergedLogs = [];
    let currentLog = { ...cleanedLogs[0] };

    for (let i = 1; i < cleanedLogs.length; i++) {
      const nextLog = cleanedLogs[i];
      const isContinuation = nextLog.message.match(/^[\s\t\n]*[|>\-.]/);

      if (
        currentLog.service === nextLog.service &&
        currentLog.level === nextLog.level &&
        (isContinuation || nextLog.message === currentLog.message)
      ) {
        currentLog.message += "\n" + nextLog.message;
      } else {
        mergedLogs.push(currentLog);
        currentLog = { ...nextLog };
      }
    }
    mergedLogs.push(currentLog);

    return mergedLogs;

  }, [logs]);

  const stats = useMemo(() => {
    const levelCounts = normalizedLogs.reduce((acc, log) => { 
      const level = log.level || "UNKNOWN";
      acc[level] = (acc[level] || 0) + 1;
      return acc;
    }, {});

    return {
      total: normalizedLogs.length,
      levels: levelCounts,
      services: [...new Set(normalizedLogs.map((log) => log.service || log.containerName))].length,
    };
  }, [normalizedLogs]);

  const handleFilterChange = (newFilters) => {
    const isPaginationChange = newFilters.limit !== undefined || newFilters.offset !== undefined;

    if (isPaginationChange) {
      setPagination((prev) => ({ ...prev, ...newFilters }));
    } else {
      setContentFilters((prev) => ({ ...prev, ...newFilters }));
      setPagination((prev) => ({ ...prev, offset: 0 }));
    }
  };

  const toggleLogPanelExpansion = () => {
    setIsLogPanelExpanded(!isLogPanelExpanded);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-slate-900">
      <div className={`mx-auto ${isLogPanelExpanded ? 'px-4 py-4' : 'container px-4 py-6'}`}>
        {/* Header */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={logoSvg} alt="logo" className="w-10 h-10" />
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Log Viewer</h1>
          </div>
          <button 
            onClick={toggleLogPanelExpansion}
            className="text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md px-3 py-1 transition-colors"
          >
            {isLogPanelExpanded ? 'Show Sidebar' : 'Full Screen Logs'}
          </button>
        </div>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Real-time log monitoring and analysis
        </p>

        {/* Main Layout */}
        <div className="lg:flex lg:gap-6 min-h-[calc(100vh-6rem)]">
          {/* Sidebar */}
          <div className={`flex-col gap-6 mb-6 lg:mb-0 transition-all duration-300
            ${isLogPanelExpanded ? 'hidden' : 'lg:w-1/3 flex'}`}>
            <LogFilters
              filters={contentFilters}
              onFilterChange={handleFilterChange}
              isStreaming={isStreaming}
              onToggleStreaming={toggleStreaming}
              onRefresh={refreshLogs}
            />
            <LogStats stats={stats} />
          </div>

          {/* Log Panel */}
          <div className={`transition-all duration-300 overflow-auto
            ${isLogPanelExpanded 
              ? 'w-full h-[calc(100vh-6rem)]' 
              : 'lg:w-2/3 h-[calc(100vh-6rem)]'}`}>
            <LogList
              logs={normalizedLogs}
              isLoading={isLoading}
              error={error}
              isStreaming={isStreaming}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export const LogViewer = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <LogViewerContent />
    </QueryClientProvider>
  );
};