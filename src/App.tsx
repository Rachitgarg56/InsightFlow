import React, { useState } from "react";
import TopBar from "./components/TopBar";
import Sidebar from "./components/Sidebar";
import DependencyGraph from "./components/DependencyGraph";
import { useGraphState } from "./hooks/useGraphState";

const App: React.FC = () => {
  const {
    nodes,
    rfNodes,
    rfEdges,
    summary,
    showCriticalOnly,
    isSimulating,
    handleSimulateFailure,
    handleReset,
    toggleCriticalView,
  } = useGraphState();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const criticalCount = summary.degraded + summary.down;

  return (
    <div className="flex flex-col h-screen w-screen overflow-hidden" style={{ background: "#0d1117" }}>
      <TopBar
        isSimulating={isSimulating}
        onSimulate={handleSimulateFailure}
        onReset={handleReset}
        showCriticalOnly={showCriticalOnly}
        onToggleCritical={toggleCriticalView}
        criticalCount={criticalCount}
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((v) => !v)}
      />

      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar
          nodes={nodes}
          summary={summary}
          isSimulating={isSimulating}
          open={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <DependencyGraph
          rfNodes={rfNodes}
          rfEdges={rfEdges}
          showCriticalOnly={showCriticalOnly}
        />
      </div>
    </div>
  );
};

export default App;
