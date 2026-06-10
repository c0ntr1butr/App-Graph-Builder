import {
  Boxes,
  Database,
  GitBranch,
  Home,
  Layers,
  Settings,
} from "lucide-react";

const navItems = [
  {
    label: "Home",
    icon: Home,
    active: false,
  },
  {
    label: "Apps",
    icon: Boxes,
    active: true,
  },
  {
    label: "Graph",
    icon: GitBranch,
    active: false,
  },
  {
    label: "Layers",
    icon: Layers,
    active: false,
  },
  {
    label: "Database",
    icon: Database,
    active: false,
  },
  {
    label: "Settings",
    icon: Settings,
    active: false,
  },
];

export const LeftRail = () => {
  return (
    <aside className="hidden w-16 shrink-0 flex-col items-center border-r border-slate-800 bg-slate-950 py-4 md:flex">
      <div className="mb-6 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-lg font-bold text-white">
        G
      </div>

      <nav className="flex flex-1 flex-col items-center gap-3">
        {navItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.label}
              type="button"
              title={item.label}
              aria-label={item.label}
              className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                item.active
                  ? "border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-500/20"
                  : "border-slate-800 bg-slate-900 text-slate-400 hover:border-slate-700 hover:bg-slate-800 hover:text-white"
              }`}
            >
              <Icon className="h-5 w-5" />
            </button>
          );
        })}
      </nav>

      <div className="mt-auto h-9 w-9 rounded-full border border-slate-700 bg-gradient-to-br from-blue-500 to-purple-500" />
    </aside>
  );
};