import { useState, useMemo, useCallback } from "react";
import { initialNodes } from "../data/mockData";
import type { NodeData } from "../data/types";
import { propagateFailure, simulateMiddlewareFailure, resetNodes, getSummary } from "../utils/propagation";
import { toReactFlowNodes, toReactFlowEdges } from "../utils/graphTransform";

export function useGraphState() {
  const [nodes, setNodes] = useState<NodeData[]>(() => propagateFailure(initialNodes));
  const [showCriticalOnly, setShowCriticalOnly] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  const visibleNodes = useMemo(() => {
    if (!showCriticalOnly) return nodes;
    return nodes.filter((n) => n.status !== "Healthy");
  }, [nodes, showCriticalOnly]);

  const rfNodes = useMemo(() => toReactFlowNodes(visibleNodes), [visibleNodes]);
  const rfEdges = useMemo(() => toReactFlowEdges(visibleNodes), [visibleNodes]);
  const summary = useMemo(() => getSummary(nodes), [nodes]);

  const handleSimulateFailure = useCallback(() => {
    setIsSimulating(true);
    setNodes((prev) => simulateMiddlewareFailure(prev));
  }, []);

  const handleReset = useCallback(() => {
    setIsSimulating(false);
    setNodes(propagateFailure(resetNodes(initialNodes)));
  }, []);

  const toggleCriticalView = useCallback(() => {
    setShowCriticalOnly((prev) => !prev);
  }, []);

  return { nodes, rfNodes, rfEdges, summary, showCriticalOnly, isSimulating, handleSimulateFailure, handleReset, toggleCriticalView };
}
