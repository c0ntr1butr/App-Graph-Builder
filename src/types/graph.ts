export type NodeStatus = "Healthy" | "Degraded" | "Down";

export type AppItem = {
  id: string;
  name: string;
  description: string;
};

export type ServiceNodeData = {
  label: string;
  description?: string;
  status: NodeStatus;
  cpuLimit: number;
};

export type AppGraph = {
  nodes: Array<{
    id: string;
    type: "service";
    position: {
      x: number;
      y: number;
    };
    data: ServiceNodeData;
  }>;
  edges: Array<{
    id: string;
    source: string;
    target: string;
  }>;
};