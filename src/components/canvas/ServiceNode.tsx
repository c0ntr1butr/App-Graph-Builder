import { Handle, Position, type NodeProps } from "@xyflow/react";
import { Server } from "lucide-react";
import type { ServiceNodeData } from "../../types/graph";

const statusClasses = {
  Healthy: "bg-emerald-500",
  Degraded: "bg-yellow-500",
  Down: "bg-red-500",
};

export const ServiceNode = ({ data, selected }: NodeProps) => {
  const nodeData = data as ServiceNodeData;

  return (
    <div
      className={`min-w-56 rounded-2xl border bg-slate-950 p-4 shadow-xl transition ${
        selected
          ? "border-blue-500 ring-2 ring-blue-500/40"
          : "border-slate-700"
      }`}
    >
      <Handle type="target" position={Position.Left} />

      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600/20 text-blue-300">
          <Server className="h-5 w-5" />
        </div>

        <div>
          <p className="text-sm font-semibold text-white">{nodeData.label}</p>
          <div className="mt-1 flex items-center gap-2">
            <span
              className={`h-2 w-2 rounded-full ${
                statusClasses[nodeData.status]
              }`}
            />
            <span className="text-xs text-slate-400">{nodeData.status}</span>
          </div>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-xs leading-5 text-slate-500">
        {nodeData.description}
      </p>

      <div className="mt-3 rounded-lg bg-slate-900 px-3 py-2 text-xs text-slate-300">
        CPU Limit: <span className="font-semibold">{nodeData.cpuLimit}%</span>
      </div>

      <Handle type="source" position={Position.Right} />
    </div>
  );
};