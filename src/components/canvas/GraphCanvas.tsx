import { useCallback, useEffect, useState } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useEdgesState,
  useNodesState,
  type Edge,
  type Node,
  type ReactFlowInstance,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import { useGraph } from "../../hooks/useGraph";
import { useUIStore } from "../../store/uiStore";
import { ServiceNode } from "./ServiceNode";
import { Skeleton } from "../ui/skeleton";

const nodeTypes = {
  service: ServiceNode,
};

type GraphCanvasProps = {
  fitViewSignal: number;
};

const GraphCanvasInner = ({ fitViewSignal }: GraphCanvasProps) => {
  const selectedAppId = useUIStore((state) => state.selectedAppId);
  const selectedNodeId = useUIStore((state) => state.selectedNodeId);
  const setSelectedNodeId = useUIStore((state) => state.setSelectedNodeId);

  const { data, isLoading, isError, refetch } = useGraph(selectedAppId);

  const [nodes, setNodes, onNodesChange] = useNodesState<Node>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);

  useEffect(() => {
    if (!data) return;

    setNodes(data.nodes as unknown as Node[]);
    setEdges(data.edges as unknown as Edge[]);
    setSelectedNodeId(null);

    window.dispatchEvent(
      new CustomEvent("selected-node-changed", {
        detail: null,
      })
    );
  }, [data, setNodes, setEdges, setSelectedNodeId]);

  useEffect(() => {
    if (!reactFlowInstance) return;

    window.setTimeout(() => {
      reactFlowInstance.fitView({ padding: 0.25 });
    }, 100);
  }, [reactFlowInstance, fitViewSignal, data]);

  const handleNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      setSelectedNodeId(node.id);

      window.dispatchEvent(
        new CustomEvent("selected-node-changed", {
          detail: node,
        })
      );
    },
    [setSelectedNodeId]
  );

  const handlePaneClick = useCallback(() => {
    setSelectedNodeId(null);

    window.dispatchEvent(
      new CustomEvent("selected-node-changed", {
        detail: null,
      })
    );
  }, [setSelectedNodeId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (!selectedNodeId) return;

      if (event.key === "Delete" || event.key === "Backspace") {
        setNodes((currentNodes) =>
          currentNodes.filter((node) => node.id !== selectedNodeId)
        );

        setEdges((currentEdges) =>
          currentEdges.filter(
            (edge) =>
              edge.source !== selectedNodeId && edge.target !== selectedNodeId
          )
        );

        setSelectedNodeId(null);

        window.dispatchEvent(
          new CustomEvent("selected-node-changed", {
            detail: null,
          })
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedNodeId, setNodes, setEdges, setSelectedNodeId]);

  useEffect(() => {
    const handleInspectorUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<{
        nodeId: string;
        data: Record<string, unknown>;
      }>;

      setNodes((currentNodes) =>
        currentNodes.map((node) => {
          if (node.id !== customEvent.detail.nodeId) {
            return node;
          }

          const updatedNode = {
            ...node,
            data: {
              ...node.data,
              ...customEvent.detail.data,
            },
          };

          window.dispatchEvent(
            new CustomEvent("selected-node-changed", {
              detail: updatedNode,
            })
          );

          return updatedNode;
        })
      );
    };

    window.addEventListener("inspector-node-update", handleInspectorUpdate);

    return () => {
      window.removeEventListener(
        "inspector-node-update",
        handleInspectorUpdate
      );
    };
  }, [setNodes]);

  if (isLoading) {
    return (
      <div className="flex h-full flex-col gap-4 bg-slate-950 p-6">
        <Skeleton className="h-10 w-56 bg-slate-800" />
        <Skeleton className="h-full w-full rounded-3xl bg-slate-900" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex h-full items-center justify-center bg-slate-950 p-6">
        <div className="max-w-sm rounded-2xl border border-red-900/60 bg-red-950/30 p-6 text-center">
          <h2 className="text-lg font-semibold text-red-200">
            Failed to load graph
          </h2>

          <p className="mt-2 text-sm text-red-200/70">
            Mock API error is enabled. Turn it off and retry.
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full bg-slate-950">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={handleNodeClick}
        onPaneClick={handlePaneClick}
        onInit={setReactFlowInstance}
        fitView
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1.4}
          color="#475569"
        />
        <Controls />
        <MiniMap
  pannable
  zoomable
  style={{
    width: 160,
    height: 110,
    background: "#020617",
  }}
/>
      </ReactFlow>
    </div>
  );
};

export const GraphCanvas = (props: GraphCanvasProps) => {
  return (
    <ReactFlowProvider>
      <GraphCanvasInner {...props} />
    </ReactFlowProvider>
  );
};