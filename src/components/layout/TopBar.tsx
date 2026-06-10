import { Menu, RefreshCcw, Maximize2 } from "lucide-react";
import { Button } from "../ui/button";
import { toggleMockError, getMockErrorState } from "../../mocks/api";
import { useUIStore } from "../../store/uiStore";

type TopBarProps = {
  onFitView: () => void;
};

export const TopBar = ({ onFitView }: TopBarProps) => {
  const setIsMobilePanelOpen = useUIStore(
    (state) => state.setIsMobilePanelOpen
  );

  const handleToggleError = () => {
    const isEnabled = toggleMockError();
    alert(`Mock error mode is now ${isEnabled ? "ON" : "OFF"}`);
  };

  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-800 bg-slate-950 px-4 text-white">
      <div className="flex items-center gap-3">
        <button
          className="rounded-lg border border-slate-700 p-2 md:hidden"
          onClick={() => setIsMobilePanelOpen(true)}
          aria-label="Open panel"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            App Graph Builder
          </h1>
          <p className="text-xs text-slate-400">
            ReactFlow canvas with service inspector
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="secondary" size="sm" onClick={onFitView}>
          <Maximize2 className="mr-2 h-4 w-4" />
          Fit
        </Button>

        <Button variant="outline" size="sm" onClick={handleToggleError}>
          <RefreshCcw className="mr-2 h-4 w-4" />
          Error: {getMockErrorState() ? "On" : "Off"}
        </Button>
      </div>
    </header>
  );
};