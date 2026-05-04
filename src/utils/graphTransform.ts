import type { Node, Edge } from "@xyflow/react";
import type { NodeData } from "../data/types";

const LAYER_X: Record<string, number> = {
  Frontend: 80,
  Middleware: 480,
  Database: 880,
};

export function toReactFlowNodes(nodes: NodeData[]): Node[] {
  const layerCounts: Record<string, number> = {};
  return nodes.map((node) => {
    const layer = node.type as string;
    layerCounts[layer] = (layerCounts[layer] || 0) + 1;
    const yIndex = layerCounts[layer];
    return {
      id: node.id,
      type: "serviceNode",
      position: { x: LAYER_X[layer], y: 60 + (yIndex - 1) * 130 },
      data: node as unknown as Record<string, unknown>,
    };
  });
}

export function toReactFlowEdges(nodes: NodeData[]): Edge[] {
  const edges: Edge[] = [];
  const statusMap = new Map(nodes.map((n) => [n.id, n.status]));
  for (const node of nodes) {
    for (const depId of node.dependencies) {
      if (!statusMap.has(depId)) continue;
      const isDown = node.status === "Down" || statusMap.get(depId) === "Down";
      const isDegraded = !isDown && (node.status === "Degraded" || statusMap.get(depId) === "Degraded");
      edges.push({
        id: `${node.id}--${depId}`,
        source: node.id,
        target: depId,
        type: "smoothstep",
        animated: isDown,
        style: {
          stroke: isDown ? "#f85149" : isDegraded ? "#d29922" : "#444c56",
          strokeWidth: isDown ? 2 : 1.5,
          opacity: isDown ? 1 : 0.7,
        },
        markerEnd: {
          type: "arrowclosed" as any,
          color: isDown ? "#f85149" : isDegraded ? "#d29922" : "#444c56",
        },
      });
    }
  }
  return edges;
}
