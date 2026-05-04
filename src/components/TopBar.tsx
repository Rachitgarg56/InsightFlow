import React from "react";

interface TopBarProps {
  isSimulating: boolean;
  onSimulate: () => void;
  onReset: () => void;
  showCriticalOnly: boolean;
  onToggleCritical: () => void;
  criticalCount: number;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const TopBar: React.FC<TopBarProps> = ({
  isSimulating,
  onSimulate,
  onReset,
  showCriticalOnly,
  onToggleCritical,
  criticalCount,
  sidebarOpen,
  onToggleSidebar,
}) => {
  return (
    <header
      className="flex items-center justify-between px-3 sm:px-5 h-12 sm:h-14 shrink-0 border-b border-[#30363d]"
      style={{ background: "#161b22" }}
    >
      {/* Brand */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        {/* Mobile sidebar toggle */}
        <button
          onClick={onToggleSidebar}
          className="sm:hidden w-7 h-7 rounded-lg flex items-center justify-center border border-[#30363d] text-[#8b949e] hover:text-[#e6edf3] hover:border-[#444c56] transition-all shrink-0"
          style={{ background: "#0d1117" }}
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? "✕" : "☰"}
        </button>

        <div
          className="w-6 h-6 sm:w-7 sm:h-7 rounded-lg flex items-center justify-center text-sm shrink-0"
          style={{ background: "linear-gradient(135deg, #1158af 0%, #d2a8ff 100%)" }}
        >
          ⬡
        </div>
        <div className="min-w-0">
          <span className="font-semibold text-[#e6edf3] text-sm tracking-tight">InsightFlow</span>
          <span className="hidden sm:inline text-[#8b949e] text-xs ml-2">System Dependency Visualizer</span>
        </div>
        <span className="hidden md:inline text-[10px] font-mono text-[#8b949e] bg-[#0d1117] border border-[#30363d] px-2 py-0.5 rounded shrink-0">
          v1.0 · Internal
        </span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Critical toggle */}
        <button
          onClick={onToggleCritical}
          className={`
            flex items-center gap-1.5 text-xs px-2 sm:px-3 py-1.5 rounded-lg border font-medium
            transition-all duration-200 cursor-pointer whitespace-nowrap
            ${showCriticalOnly
              ? "bg-[#2a0e0d] border-[#da3633] text-[#f85149]"
              : "bg-[#0d1117] border-[#30363d] text-[#8b949e] hover:border-[#444c56] hover:text-[#e6edf3]"
            }
          `}
        >
          <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${showCriticalOnly ? "bg-[#f85149] animate-pulse" : "bg-[#444c56]"}`} />
          {/* Full label on sm+, icon only on xs */}
          <span className="hidden sm:inline">Show Critical Only</span>
          <span className="sm:hidden">Critical</span>
          {criticalCount > 0 && (
            <span className={`text-[10px] font-mono px-1.5 rounded-full ${showCriticalOnly ? "bg-[#f85149]/20 text-[#f85149]" : "bg-[#da3633]/20 text-[#f85149]"}`}>
              {criticalCount}
            </span>
          )}
        </button>

        <div className="hidden sm:block h-4 w-px" style={{ background: "#30363d" }} />

        {/* Simulate / Reset */}
        {!isSimulating ? (
          <button
            onClick={onSimulate}
            className="flex items-center gap-1.5 text-xs px-2 sm:px-4 py-1.5 rounded-lg border border-[#da3633] bg-[#2a0e0d] text-[#f85149] font-medium hover:bg-[#3d1210] hover:border-[#f85149] transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <span>⚡</span>
            <span className="hidden sm:inline">Simulate Middleware Failure</span>
            <span className="sm:hidden">Simulate</span>
          </button>
        ) : (
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs px-2 sm:px-4 py-1.5 rounded-lg border border-[#238636] bg-[#0d2a14] text-[#3fb950] font-medium hover:bg-[#0f3317] hover:border-[#3fb950] transition-all duration-200 cursor-pointer whitespace-nowrap"
          >
            <span>↺</span>
            <span className="hidden sm:inline">Reset State</span>
            <span className="sm:hidden">Reset</span>
          </button>
        )}
      </div>
    </header>
  );
};

export default TopBar;
