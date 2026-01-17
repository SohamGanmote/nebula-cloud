'use client'

import { useEffect, useState } from "react";

interface AppLog {
  name: string;
  framework: string;
  logs: string;
}

export default function Logs() {
  const [logs, setLogs] = useState<AppLog[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch("/api/logs");
        const data = await res.json();
        if (data.status) {
          setLogs(data.logs);
        }
      } catch (err) {
        console.error("Failed to fetch logs:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchLogs();

    const interval = setInterval(fetchLogs, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <div className="p-4 text-center text-gray-500">Loading logs...</div>;

  if (!logs.length) return <div className="p-4 text-center text-gray-500">No logs available</div>;

  return (
    <div className="p-4 space-y-6">
      {logs.map((app) => (
        <div key={app.name} className="border rounded-md shadow-sm bg-slate-50 dark:bg-slate-900/50">
          <div className="px-4 py-2 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{app.name}</h3>
            <span className="text-xs text-muted-foreground">{app.framework}</span>
          </div>
          <pre className="p-4 overflow-auto h-64 bg-black text-green-400 rounded-b-md text-xs">
            {app.logs}
          </pre>
        </div>
      ))}
    </div>
  );
}
