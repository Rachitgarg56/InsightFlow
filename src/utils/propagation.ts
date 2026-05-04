import type { NodeData, Status } from "../data/types";

export function propagateFailure(nodes: NodeData[]): NodeData[] {
  const updated: NodeData[] = nodes.map((n) => ({ ...n }));
  const downIds = new Set<string>(updated.filter((n) => n.status === "Down").map((n) => n.id));
  let changed = true;
  while (changed) {
    changed = false;
    for (const node of updated) {
      if (node.status === "Down") continue;
      const dependsOnDown = node.dependencies.some((depId) => downIds.has(depId));
      if (dependsOnDown) {
        node.status = "Down";
        downIds.add(node.id);
        changed = true;
      }
    }
  }
  return updated;
}

export function simulateMiddlewareFailure(nodes: NodeData[]): NodeData[] {
  const withFailures: NodeData[] = nodes.map((n) => ({
    ...n,
    status: n.type === "Middleware" ? ("Down" as Status) : n.status,
  }));
  return propagateFailure(withFailures);
}

export function resetNodes(originalNodes: NodeData[]): NodeData[] {
  return originalNodes.map((n) => ({ ...n }));
}

export function getSummary(nodes: NodeData[]) {
  return {
    healthy: nodes.filter((n) => n.status === "Healthy").length,
    degraded: nodes.filter((n) => n.status === "Degraded").length,
    down: nodes.filter((n) => n.status === "Down").length,
    total: nodes.length,
  };
}
