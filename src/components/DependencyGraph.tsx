import React from "react";
import { ReactFlow, Background, Controls, MiniMap, BackgroundVariant } from "@xyflow/react";
import type { NodeTypes, Node, Edge } from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import ServiceNode from "./ServiceNode";
import type { NodeData } from "../data/types";

interface DependencyGraphProps {
  rfNodes: Node[];
  rfEdges: Edge[];
  showCriticalOnly: boolean;
}

const nodeTypes: NodeTypes = { serviceNode: ServiceNode as any };

const DependencyGraph: React.FC<DependencyGraphProps> = ({ rfNodes, rfEdges, showCriticalOnly }) => {
  return (
    <div className="flex-1 relative" style={{ background: "#0d1117" }}>
      {/* Layer labels — horizontal on desktop, hidden on mobile (too cramped) */}
      <div className="absolute top-3 left-0 right-0 hidden sm:flex justify-around pointer-events-none z-10 px-8">
        {[
          { label: "Frontend Layer",   color: "#79c0ff" },
          { label: "Middleware Layer", color: "#d2a8ff" },
          { label: "Database Layer",   color: "#ffa657" },
        ].map((layer) => (
          <div
            key={layer.label}
            className="text-[11px] font-mono px-2.5 py-1 rounded-full border"
            style={{ color: layer.color, borderColor: `${layer.color}33`, background: `${layer.color}11` }}
          >
            {layer.label}
          </div>
        ))}
      </div>

      {/* Mobile layer legend — compact pill row */}
      <div className="absolute top-2 left-0 right-0 flex sm:hidden justify-center gap-1.5 pointer-events-none z-10 px-3">
        {[
          { label: "FE", color: "#79c0ff" },
          { label: "MW", color: "#d2a8ff" },
          { label: "DB", color: "#ffa657" },
        ].map((layer) => (
          <div
            key={layer.label}
            className="text-[10px] font-mono px-2 py-0.5 rounded-full border"
            style={{ color: layer.color, borderColor: `${layer.color}44`, background: `${layer.color}18` }}
          >
            {layer.label}
          </div>
        ))}
      </div>

      {/* Empty state */}
      {rfNodes.length === 0 && showCriticalOnly && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 pointer-events-none">
          <div className="text-4xl mb-3">✓</div>
          <div className="text-green-400 font-semibold text-sm">All Systems Healthy</div>
          <div className="text-gray-500 text-xs mt-1">No critical services to display</div>
        </div>
      )}

      <ReactFlow
        nodes={rfNodes}
        edges={rfEdges}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{ padding: 0.15, maxZoom: 1.1 }}
        minZoom={0.15}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} color="#1c2128" />
        <Controls style={{ bottom: 16, left: 12 }} showInteractive={false} />
        <MiniMap
          nodeColor={(node: Node) => {
            const data = node.data as unknown as NodeData;
            if (!data) return "#30363d";
            return data.status === "Down" ? "#f85149" : data.status === "Degraded" ? "#d29922" : "#3fb950";
          }}
          maskColor="rgba(13, 17, 23, 0.7)"
          // Hide minimap on very small screens via inline style check
          style={{ bottom: 16, right: 12 }}
          className="hidden sm:block"
        />
      </ReactFlow>
    </div>
  );
};

export default DependencyGraph;
