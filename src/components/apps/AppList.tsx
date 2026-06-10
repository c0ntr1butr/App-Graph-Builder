import { AlertCircle } from "lucide-react";

import { useApps } from "../../hooks/useApps";
import { useUIStore } from "../../store/uiStore";
import { Button } from "../ui/button";
import { Skeleton } from "../ui/skeleton";

export const AppList = () => {
  const appsQuery = useApps();

  const selectedAppId = useUIStore((state) => state.selectedAppId);
  const setSelectedAppId = useUIStore((state) => state.setSelectedAppId);

  if (appsQuery.isLoading) {
    return (
      <section className="space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Apps</h2>
          <p className="text-xs text-slate-400">Loading applications...</p>
        </div>

        <Skeleton className="h-16 w-full bg-slate-800" />
        <Skeleton className="h-16 w-full bg-slate-800" />
        <Skeleton className="h-16 w-full bg-slate-800" />
      </section>
    );
  }

  if (appsQuery.isError) {
    return (
      <section className="rounded-2xl border border-red-900/60 bg-red-950/30 p-4">
        <div className="mb-3 flex items-center gap-2 text-red-300">
          <AlertCircle className="h-4 w-4" />
          <p className="text-sm font-medium">Failed to load apps</p>
        </div>

        <p className="mb-3 text-xs text-red-200/80">
          Mock API error is enabled. Turn it off from the top bar and retry.
        </p>

        <Button
          type="button"
          size="sm"
          variant="destructive"
          onClick={() => appsQuery.refetch()}
        >
          Retry
        </Button>
      </section>
    );
  }

 const apps = appsQuery.data ?? [];

  return (
    <section className="space-y-3">
      <div>
        <h2 className="text-sm font-semibold text-slate-100">Apps</h2>
        <p className="text-xs text-slate-400">
          Select an app to load its graph.
        </p>
      </div>

      <div className="space-y-2">
        {apps.map((app) => {
          const isSelected = app.id === selectedAppId;

          return (
            <button
              key={app.id}
              type="button"
              onClick={() => setSelectedAppId(app.id)}
              className={`w-full rounded-xl border p-3 text-left transition ${
                isSelected
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-slate-800 bg-slate-900 hover:border-slate-700"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-slate-100">
                  {app.name}
                </p>

                {isSelected ? (
                  <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                    Active
                  </span>
                ) : null}
              </div>

              <p className="mt-1 text-xs leading-5 text-slate-400">
                {app.description}
              </p>
            </button>
          );
        })}
      </div>
    </section>
  );
};