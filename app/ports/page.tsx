"use client";

import { useEffect, useState } from "react";

type PortInfo = {
  port: number;
  occupied: boolean;
  appName: string;
  framework: string;
};

const openPorts = [
  {
    port: 22,
    appName: "SSH",
  },
  {
    port: 8080,
    appName: "Nginx",
  },
  {
    port: 25565,
    appName: "Minecraft Server",
  },
  {
    port: 8096,
    appName: "Jellyfin Streaming",
  }
]

function PortCard({ port }: { port: PortInfo }) {
  const isActive = port.occupied === true;

  return (
    <div
      className={`p-6 border rounded-lg transition-all hover:shadow-md ${isActive
        ? "bg-gradient-to-br from-green-50 to-emerald-50 border-green-200"
        : "bg-gradient-to-br from-gray-50 to-gray-100 border-gray-200"
        }`}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="text-3xl font-bold text-gray-900">{port.port}</div>
          <div>
            <p className="font-semibold text-gray-900">{port.appName || "Open Port"}</p>
            <p className="text-xs text-gray-500">TCP</p>
          </div>
        </div>

        <div
          className={`px-3 py-1 rounded-full text-xs font-semibold ${isActive ? "bg-green-100 text-green-800" : "bg-gray-200 text-gray-700"
            }`}
        >
          {isActive ? "✓ Active" : "• Inactive"}
        </div>
      </div>

      {port.framework &&
        <p className="text-sm text-gray-600 mb-3 capitalize">{port.framework} application</p>
      }

      <div className="pt-3 border-t border-gray-200">
        <p className="text-xs text-gray-500">
          <strong>Process:</strong> {isActive ? "pm2 (cloud-app)" : "idle"}
        </p>
      </div>
    </div>
  )
}

export default function PortDashboard() {
  const [ports, setPorts] = useState<PortInfo[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPorts = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/ports");
      const data = await res.json();
      setPorts(data.data || []);
    } catch {
      setPorts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPorts();
  }, []);

  if (loading) {
    return <p className="p-6 text-gray-500 text-lg">Loading ports...</p>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 text-balance">
          Open Ports & Running Services
        </h1>
        <p className="text-lg text-gray-600 mb-8 leading-relaxed">
          Monitor all open ports on your server and the services running on them. This dashboard shows real-time
          status of your deployments.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-100 rounded-lg">
          <div className="text-3xl font-bold text-blue-600 mb-2">{ports.length || 0}</div>
          <p className="text-gray-700 text-sm">Total Open Ports</p>
        </div>

        <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-lg">
          <div className="text-3xl font-bold text-green-600 mb-2">{ports.filter(item => item.occupied).length || 0}</div>
          <p className="text-gray-700 text-sm">Active Services</p>
        </div>

        <div className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50 border border-yellow-100 rounded-lg">
          <div className="text-3xl font-bold text-yellow-600 mb-2">{ports.filter(item => !item.occupied).length || 5}</div>
          <p className="text-gray-700 text-sm">Inactive Ports</p>
        </div>
      </div>

      {/* System Ports */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2">System Ports</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {openPorts.map((port) => (
            <div
              className={`p-6 border rounded-lg transition-all hover:shadow-md bg-gradient-to-br from-green-50 to-emerald-50 border-green-200`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-3xl font-bold text-gray-900">{port.port}</div>
                  <div>
                    <p className="font-semibold text-gray-900">{port.appName || "Open Port"}</p>
                  </div>
                </div>
                <div
                  className={`px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800`}
                >
                  ✓ Active
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Application Ports (3001-3005) */}
      <section>
        <h2 className="text-2xl font-bold text-gray-900 mb-6 pb-4 border-b-2">
          Application Ports (3001-3005)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ports.map((port) => (
            <PortCard key={port.port} port={port} />
          ))}
        </div>
      </section>
    </div>
  );
}
