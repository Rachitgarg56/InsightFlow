import React, { memo } from "react";
import { Handle, Position } from "@xyflow/react";
import type { NodeData, Status, NodeType } from "../data/types";

interface ServiceNodeProps {
  data: Record<string, unknown>;
  selected: boolean;
}

const STATUS_STYLES: Record<Status, { dot: string; border: string; bg: string; label: string; pulse: string }> = {
  Healthy: { dot: "bg-green-500", border: "border-green-800", bg: "bg-green-950", label: "text-green-400", pulse: "" },
  Degraded: { dot: "bg-yellow-500", border: "border-yellow-800", bg: "bg-yellow-950", label: "text-yellow-400", pulse: "node-degraded-pulse" },
  Down: { dot: "bg-red-500", border: "border-red-800", bg: "bg-red-950", label: "text-red-400", pulse: "node-down-pulse" },
};

const TYPE_ICON: Record<NodeType, string> = { Frontend: "◈", Middleware: "⬡", Database: "◉" };
const TYPE_COLOR: Record<NodeType, string> = { Frontend: "text-blue-300", Middleware: "text-purple-300", Database: "text-orange-300" };
const TYPE_BG: Record<NodeType, string> = { Frontend: "bg-blue-950", Middleware: "bg-purple-950", Database: "bg-orange-950" };
const TYPE_BAR: Record<NodeType, string> = {
  Frontend: "linear-gradient(90deg, #1158af 0%, #79c0ff 100%)",
  Middleware: "linear-gradient(90deg, #6e40c9 0%, #d2a8ff 100%)",
  Database: "linear-gradient(90deg, #9e4a00 0%, #ffa657 100%)",
};

const ServiceNode: React.FC<ServiceNodeProps> = memo(({ data, selected }) => {
  const node = data as unknown as NodeData;
  const st = STATUS_STYLES[node.status];

  return (
    <div
      className={`relative rounded-xl border ${st.border} ${st.pulse} min-w-[160px] overflow-hidden transition-all duration-300 shadow-lg ${selected ? "ring-2 ring-blue-400 ring-offset-1 ring-offset-gray-900" : ""}`}
      style={{ background: "#161b22" }}
    >
      <div className="h-0.5 w-full" style={{ background: TYPE_BAR[node.type] }} />
      <div className="px-3.5 py-3">
        <div className="flex items-center justify-between mb-2">
          <span className={`text-[10px] font-mono font-medium px-1.5 py-0.5 rounded ${TYPE_BG[node.type]} ${TYPE_COLOR[node.type]}`}>
            {TYPE_ICON[node.type]} {node.type.toUpperCase()}
          </span>
          <div className={`w-2 h-2 rounded-full ${st.dot}`} />
        </div>
        <div className="text-sm font-semibold text-gray-100 leading-tight mb-2">{node.label}</div>
        <div className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full ${st.bg} ${st.label} border ${st.border}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${st.dot} ${node.status === "Down" ? "animate-pulse" : ""}`} />
          {node.status}
        </div>
      </div>
      <Handle type="source" position={Position.Right} style={{ right: -5, top: "50%" }} />
      <Handle type="target" position={Position.Left} style={{ left: -5, top: "50%" }} />
    </div>
  );
});

ServiceNode.displayName = "ServiceNode";
export default ServiceNode;
