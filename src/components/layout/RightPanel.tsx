import { X } from "lucide-react";

import { AppList } from "../apps/AppList";
import { NodeInspector } from "../inspector/NodeInspector";
import { useUIStore } from "../../store/uiStore";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "../ui/sheet";

const PanelContent = () => {
  return (
    <div className="flex h-full flex-col gap-5 overflow-y-auto p-4">
      <AppList />
      <NodeInspector />
    </div>
  );
};

export const RightPanel = () => {
  const isMobilePanelOpen = useUIStore((state) => state.isMobilePanelOpen);
  const setIsMobilePanelOpen = useUIStore(
    (state) => state.setIsMobilePanelOpen
  );

  return (
    <>
      <aside className="hidden w-96 shrink-0 border-l border-slate-800 bg-slate-950 md:block">
        <PanelContent />
      </aside>

      <Sheet open={isMobilePanelOpen} onOpenChange={setIsMobilePanelOpen}>
        <SheetContent
          side="right"
          className="w-[360px] border-slate-800 bg-slate-950 p-0 text-white sm:w-[420px]"
        >
          <SheetHeader className="border-b border-slate-800 p-4">
            <div className="flex items-center justify-between">
              <SheetTitle className="text-white">App Panel</SheetTitle>

              <button
                type="button"
                className="rounded-lg border border-slate-700 p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white"
                onClick={() => setIsMobilePanelOpen(false)}
                aria-label="Close panel"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </SheetHeader>

          <PanelContent />
        </SheetContent>
      </Sheet>
    </>
  );
};