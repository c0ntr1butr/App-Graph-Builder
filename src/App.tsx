import { useState } from "react";

import { TopBar } from "./components/layout/TopBar";
import { LeftRail } from "./components/layout/LeftRail";
import { RightPanel } from "./components/layout/RightPanel";
import { GraphCanvas } from "./components/canvas/GraphCanvas";

function App() {
  const [fitViewSignal, setFitViewSignal] = useState(0);

  const handleFitView = () => {
    setFitViewSignal((currentValue) => currentValue + 1);
  };

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-slate-950 text-white">
      <TopBar onFitView={handleFitView} />

      <div className="flex min-h-0 flex-1">
        <LeftRail />

        <main className="min-w-0 flex-1 bg-slate-950">
          <GraphCanvas fitViewSignal={fitViewSignal} />
        </main>

        <RightPanel />
      </div>
    </div>
  );
}

export default App;