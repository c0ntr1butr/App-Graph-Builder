import { useEffect, useState } from "react";
import type { Node } from "@xyflow/react";

import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Slider } from "../ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { useUIStore } from "../../store/uiStore";
import type { ServiceNodeData } from "../../types/graph";

const badgeClass: Record<string, string> = {
  Healthy: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  Degraded: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
  Down: "bg-red-500/20 text-red-300 border-red-500/40",
};

export const NodeInspector = () => {
  const selectedNodeId = useUIStore((state) => state.selectedNodeId);
  const activeInspectorTab = useUIStore((state) => state.activeInspectorTab);
  const setActiveInspectorTab = useUIStore(
    (state) => state.setActiveInspectorTab
  );

  const [selectedNode, setSelectedNode] = useState<Node | null>(null);

  useEffect(() => {
    const handleSelectedNodeChanged = (event: Event) => {
      const customEvent = event as CustomEvent<Node | null>;
      setSelectedNode(customEvent.detail);
    };

    window.addEventListener("selected-node-changed", handleSelectedNodeChanged);

    return () => {
      window.removeEventListener(
        "selected-node-changed",
        handleSelectedNodeChanged
      );
    };
  }, []);

  if (!selectedNodeId || !selectedNode) {
    return (
      <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
        <h2 className="text-sm font-semibold text-slate-100">
          Node Inspector
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Select a service node on the canvas to inspect and edit its
          configuration.
        </p>
      </section>
    );
  }

  const nodeData = selectedNode.data as ServiceNodeData;

  const updateNodeData = (data: Partial<ServiceNodeData>) => {
    const updatedNode = {
      ...selectedNode,
      data: {
        ...selectedNode.data,
        ...data,
      },
    };

    setSelectedNode(updatedNode);

    window.dispatchEvent(
      new CustomEvent("inspector-node-update", {
        detail: {
          nodeId: selectedNode.id,
          data,
        },
      })
    );
  };

  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900 p-4">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">
            Service Node
          </h2>
          <p className="mt-1 text-xs text-slate-500">{selectedNode.id}</p>
        </div>

        <Badge
          variant="outline"
          className={`border ${badgeClass[nodeData.status]}`}
        >
          {nodeData.status}
        </Badge>
      </div>

      <Tabs
        value={activeInspectorTab}
        onValueChange={(value) =>
          setActiveInspectorTab(value as "config" | "runtime")
        }
      >
        <TabsList className="grid w-full grid-cols-2 bg-slate-950">
          <TabsTrigger value="config">Config</TabsTrigger>
          <TabsTrigger value="runtime">Runtime</TabsTrigger>
        </TabsList>

        <TabsContent value="config" className="mt-4 space-y-4">
          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">
              Node name
            </label>
            <Input
              value={nodeData.label}
              onChange={(event) =>
                updateNodeData({
                  label: event.target.value,
                })
              }
              className="border-slate-700 bg-slate-950 text-white"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-medium text-slate-300">
              Description
            </label>
            <Textarea
              value={nodeData.description ?? ""}
              onChange={(event) =>
                updateNodeData({
                  description: event.target.value,
                })
              }
              className="min-h-24 border-slate-700 bg-slate-950 text-white"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-3">
              <label className="text-xs font-medium text-slate-300">
                CPU Limit
              </label>

              <Input
                type="number"
                min={0}
                max={100}
                value={nodeData.cpuLimit}
                onChange={(event) =>
                  updateNodeData({
                    cpuLimit: Math.max(
                      0,
                      Math.min(100, Number(event.target.value))
                    ),
                  })
                }
                className="h-8 w-24 border-slate-700 bg-slate-950 text-white"
              />
            </div>

            <Slider
              value={[nodeData.cpuLimit]}
              max={100}
              min={0}
              step={1}
              onValueChange={(value) =>
                updateNodeData({
                  cpuLimit: value[0],
                })
              }
            />
          </div>
        </TabsContent>

        <TabsContent value="runtime" className="mt-4 space-y-3">
          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
            <p className="text-xs text-slate-500">Status</p>
            <p className="mt-1 text-sm font-semibold text-slate-100">
              {nodeData.status}
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950 p-3">
            <p className="text-xs text-slate-500">Current CPU Limit</p>
            <p className="mt-1 text-sm font-semibold text-slate-100">
              {nodeData.cpuLimit}%
            </p>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  );
};