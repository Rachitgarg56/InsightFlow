import React from "react";
import type { NodeData, NodeType, Status } from "../data/types";

interface SidebarProps {
  nodes: NodeData[];
  summary: { healthy: number; degraded: number; down: number; total: number };
  isSimulating: boolean;
  open: boolean;
  onClose: () => void;
}

const STATUS_STYLE: Record<Status, { dot: string; text: string; bg: string; border: string; short: string }> = {
  Healthy:  { dot: "bg-green-500",  text: "text-green-400",  bg: "bg-green-950",  border: "border-green-800",  short: "OK"   },
  Degraded: { dot: "bg-yellow-500", text: "text-yellow-400", bg: "bg-yellow-950", border: "border-yellow-800", short: "DEG"  },
  Down:     { dot: "bg-red-500",    text: "text-red-400",    bg: "bg-red-950",    border: "border-red-800",    short: "DOWN" },
};

const SectionLabel: React.FC<{ label: string }> = ({ label }) => (
  <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest mb-2 mt-4">{label}</div>
);

const SidebarContent: React.FC<Omit<SidebarProps, "open" | "onClose">> = ({ nodes, summary, isSimulating }) => {
  const healthPercent = Math.round((summary.healthy / summary.total) * 100);
  const byType = nodes.reduce<Record<NodeType, NodeData[]>>((acc, node) => {
    acc[node.type] = acc[node.type] || [];
    acc[node.type].push(node);
    return acc;
  }, {} as Record<NodeType, NodeData[]>);

  const barColor = healthPercent === 100 ? "#3fb950" : healthPercent >= 60 ? "#d29922" : "#f85149";
  const barTextClass = healthPercent === 100 ? "text-green-400" : healthPercent >= 60 ? "text-yellow-400" : "text-red-400";

  return (
    <div className="p-4">
      {/* System health */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-xs font-medium text-gray-100">System Health</span>
          <span className={`text-xs font-mono font-semibold ${barTextClass}`}>{healthPercent}%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-gray-900 overflow-hidden">
          <div className="h-full rounded-full transition-all duration-700" style={{ width: `${healthPercent}%`, background: barColor }} />
        </div>
      </div>

      {/* Status counters */}
      <div className="grid grid-cols-3 gap-2">
        {(["Healthy", "Degraded", "Down"] as Status[]).map((status) => {
          const count = status === "Healthy" ? summary.healthy : status === "Degraded" ? summary.degraded : summary.down;
          const st = STATUS_STYLE[status];
          return (
            <div key={status} className={`rounded-lg p-2.5 border ${st.bg} ${st.border} text-center`}>
              <div className={`text-lg font-semibold font-mono ${st.text}`}>{count}</div>
              <div className="text-[9px] text-gray-500 mt-0.5">{status}</div>
            </div>
          );
        })}
      </div>

      {/* Simulation banner */}
      {isSimulating && (
        <div className="mt-3 px-3 py-2 rounded-lg bg-red-950 border border-red-800 flex items-start gap-2">
          <span className="text-red-400 text-xs mt-px">⚠</span>
          <div>
            <div className="text-[11px] font-semibold text-red-400">Simulation Active</div>
            <div className="text-[10px] text-gray-500 mt-0.5 leading-tight">Middleware layer is down. Dependent services affected.</div>
          </div>
        </div>
      )}

      {/* Node list by layer */}
      {(["Frontend", "Middleware", "Database"] as NodeType[]).map((type) => {
        const typeNodes = byType[type] || [];
        return (
          <div key={type}>
            <SectionLabel label={`${type} · ${typeNodes.length}`} />
            <div className="flex flex-col gap-1">
              {typeNodes.map((node) => {
                const st = STATUS_STYLE[node.status];
                return (
                  <div key={node.id} className={`flex items-center justify-between rounded-lg px-3 py-2 border ${st.border} ${st.bg} transition-all duration-300`}>
                    <div className="flex items-center gap-2 min-w-0">
                      <div className={`w-1.5 h-1.5 rounded-full shrink-0 ${st.dot} ${node.status === "Down" ? "animate-pulse" : ""}`} />
                      <span className="text-[11px] text-gray-100 truncate font-medium">{node.label}</span>
                    </div>
                    <span className={`text-[9px] font-mono shrink-0 ml-2 ${st.text}`}>{st.short}</span>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}

      {/* Legend */}
      <SectionLabel label="Node Types" />
      <div className="space-y-1.5">
        {[
          { label: "Frontend",   color: "text-blue-300",   icon: "◈", bg: "bg-blue-950"   },
          { label: "Middleware", color: "text-purple-300", icon: "⬡", bg: "bg-purple-950" },
          { label: "Database",   color: "text-orange-300", icon: "◉", bg: "bg-orange-950" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-2">
            <span className={`text-xs ${item.color} ${item.bg} px-1.5 py-0.5 rounded`}>{item.icon}</span>
            <span className="text-[11px] text-gray-500">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 pt-3 border-t border-gray-800 text-[10px] text-gray-600 font-mono">{summary.total} services monitored</div>
    </div>
  );
};

const Sidebar: React.FC<SidebarProps> = ({ nodes, summary, isSimulating, open, onClose }) => {
  return (
    <>
      {/* Desktop sidebar — always visible on sm+ */}
      <aside
        className="hidden sm:flex w-64 shrink-0 border-r border-gray-800 flex-col overflow-y-auto"
        style={{ background: "#161b22" }}
      >
        <SidebarContent nodes={nodes} summary={summary} isSimulating={isSimulating} />
      </aside>

      {/* Mobile drawer — slides up from bottom */}
      {/* Backdrop */}
      <div
        className={`sm:hidden fixed inset-0 z-30 bg-black/60 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={onClose}
      />

      {/* Drawer panel */}
      <div
        className={`sm:hidden fixed bottom-0 left-0 right-0 z-40 rounded-t-2xl border-t border-gray-700 overflow-y-auto transition-transform duration-300 ease-out`}
        style={{
          background: "#161b22",
          maxHeight: "75vh",
          transform: open ? "translateY(0)" : "translateY(100%)",
        }}
      >
        {/* Drag handle */}
        <div className="flex justify-center pt-3 pb-1 sticky top-0" style={{ background: "#161b22" }}>
          <div className="w-10 h-1 rounded-full bg-gray-600" />
        </div>
        <div className="flex items-center justify-between px-4 pb-2 sticky top-5" style={{ background: "#161b22" }}>
          <span className="text-xs font-semibold text-gray-300">System Summary</span>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-200 text-lg leading-none p-1">✕</button>
        </div>
        <SidebarContent nodes={nodes} summary={summary} isSimulating={isSimulating} />
      </div>
    </>
  );
};

export default Sidebar;
