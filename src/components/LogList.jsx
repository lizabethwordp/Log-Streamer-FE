import React, { useEffect, useRef } from 'react';
import { format } from 'date-fns';
import { Info } from 'lucide-react';

const formatLogToRawText = (log) => {
  if (!log || !log.timestamp) return "INVALID LOG ENTRY: Missing timestamp or data.";

//   const timestamp = format(new Date(log.timestamp), 'yyyy-MM-dd HH:mm:ss.SSS');
//   const level = (log.level ?? 'UNKNOWN').toUpperCase().padEnd(5);
//   const thread = `[${log.thread ?? 'N/A'}]`;
//   const service = `${log.service ?? 'N/A'}`;
  
  let line = `${log.message ?? 'No message content.'}`;

//   let line = `${timestamp} ${level} ${thread} ${service} : ${log.message ?? 'No message content.'}`;

  if (log.metadata) {
    line += `\n    Metadata: ${JSON.stringify(log.metadata, null, 2)}`;
  }

  return line;
};

export const LogList = ({ logs = [], isLoading, error, isStreaming }) => {
  const logEndRef = useRef(null);

  useEffect(() => {
    if (isStreaming && logEndRef.current) {
      logEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs, isStreaming]);

  if (isLoading && logs.length === 0) {
    return <div className="p-4 font-mono text-gray-700">Loading logs...</div>;
  }

  if (error) {
    return <div className="p-4 text-red-600 font-mono">
      Error loading logs: {error.message || 'Unknown error'}
    </div>;
  }

  const rawLogText = logs.map(formatLogToRawText).join('\n');

  return (
    <div className="bg-white dark:bg-slate-800 text-black dark:text-white font-mono rounded-lg shadow overflow-auto h-full">
      <div className="sticky top-0 bg-white dark:bg-slate-800 z-10 px-2 py-1 border-b border-gray-300 dark:border-slate-700 flex justify-between items-center">
        <h2 className="text-lg text-gray-700 dark:text-gray-300">Raw Logs ({logs.length})</h2>
        {isStreaming && <span className="text-green-500 font-bold animate-pulse">LIVE</span>}
      </div>

      {logs.length === 0 ? (
        <div className="p-4 text-center text-gray-500 dark:text-gray-400">
          <Info className="w-6 h-6 mx-auto mb-2" />
          No logs available.
        </div>
      ) : (
        <pre className="whitespace-pre-wrap text-xs md:text-sm p-2">
          {rawLogText}
          <div ref={logEndRef} />
        </pre>
      )}
    </div>
  );
};


// import React, { useEffect, useRef } from 'react';
// import { format } from 'date-fns';
// import { Info } from 'lucide-react';
// import clsx from 'clsx';

// // const formatLogToRawText = (log) => {
// //   if (!log || !log.timestamp) return "INVALID LOG ENTRY: Missing timestamp or data.";
// //   const timestamp = format(new Date(log.timestamp), 'yyyy-MM-dd HH:mm:ss.SSS');
// //   const level = (log.level ?? 'UNKNOWN').toUpperCase().padEnd(5);
// //   const service = `[${log.service ?? 'N/A'}]`.padEnd(10);
// //   let line = `${timestamp} ${level} ${service} ${log.message ?? 'No message content.'}`;
// //   if (log.metadata) line += `\n    Metadata: ${JSON.stringify(log.metadata, null, 2)}`;
// //   return line;
// // };

// const formatLogToRawText = (log) => {
//   if (!log || !log.timestamp) return "INVALID LOG ENTRY: Missing timestamp or data.";
  
//   const timestamp = format(new Date(log.timestamp), 'yyyy-MM-dd HH:mm:ss.SSS');
// //   const level = (log.level ?? 'UNKNOWN').toUpperCase().padEnd(5);
  
//   // 1. **NEW:** Extract and format the thread name
//   const thread = `[${log.thread ?? 'N/A'}]`; 
  
//   // The service (logger name) needs to be handled carefully for padding
//   // I recommend removing the padding on the service field unless you know 
//   // the exact width you need, as thread names can be long.
//   const service = `${log.service ?? 'N/A'}`; 
  
//   // 2. **MODIFIED:** Insert the thread variable into the log line
//   let line = `${timestamp} ${level} ${thread} ${service} : ${log.message ?? 'No message content.'}`;
  
//   if (log.metadata) line += `\n    Metadata: ${JSON.stringify(log.metadata, null, 2)}`;
//   return line;
// };

// export const LogList = ({ logs = [], isLoading, error, isStreaming }) => {
//   const logEndRef = useRef(null);

//   useEffect(() => {
//     if (isStreaming && logEndRef.current) {
//       logEndRef.current.scrollIntoView({ behavior: "smooth" });
//     }
//   }, [logs, isStreaming]);

//   if (isLoading && logs.length === 0) return <div className="p-4 font-mono text-gray-700">Loading logs...</div>;
//   if (error) return <div className="p-4 text-red-600 font-mono">Error loading logs: {error.message || 'Unknown error'}</div>;

//   const rawLogText = logs.map(formatLogToRawText).join('\n');

//   return (
//     <div className="bg-white dark:bg-slate-800 text-black dark:text-white font-mono rounded-lg shadow overflow-auto h-full">
//       <div className="sticky top-0 bg-white dark:bg-slate-800 z-10 px-2 py-1 border-b border-gray-300 dark:border-slate-700 flex justify-between items-center">
//         <h2 className="text-lg text-gray-700 dark:text-gray-300">Raw Logs ({logs.length})</h2>
//         {isStreaming && <span className="text-green-500 font-bold animate-pulse">LIVE</span>}
//       </div>
//       {logs.length === 0 ? (
//         <div className="p-4 text-center text-gray-500 dark:text-gray-400">
//           <Info className="w-6 h-6 mx-auto mb-2" />
//           No logs available.
//         </div>
//       ) : (
//         <pre className="whitespace-pre-wrap text-xs md:text-sm p-2">
//           {rawLogText}
//           <div ref={logEndRef} />
//         </pre>
//       )}
//     </div>
//   );
// };
