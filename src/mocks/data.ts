import type { AppGraph, AppItem } from "../types/graph";

export const apps: AppItem[] = [
  {
    id: "app-1",
    name: "Payments App",
    description: "Handles checkout and payment workflows.",
  },
  {
    id: "app-2",
    name: "Analytics App",
    description: "Processes product analytics events.",
  },
  {
    id: "app-3",
    name: "Support App",
    description: "Customer support and ticket routing.",
  },
];

export const graphs: Record<string, AppGraph> = {
  "app-1": {
    nodes: [
      {
        id: "api-gateway",
        type: "service",
        position: { x: 80, y: 120 },
        data: {
          label: "API Gateway",
          description: "Routes incoming payment requests.",
          status: "Healthy",
          cpuLimit: 60,
        },
      },
      {
        id: "payment-service",
        type: "service",
        position: { x: 380, y: 80 },
        data: {
          label: "Payment Service",
          description: "Processes payment transactions.",
          status: "Degraded",
          cpuLimit: 75,
        },
      },
      {
        id: "database",
        type: "service",
        position: { x: 380, y: 260 },
        data: {
          label: "PostgreSQL DB",
          description: "Stores transaction data.",
          status: "Healthy",
          cpuLimit: 45,
        },
      },
    ],
    edges: [
      { id: "e1", source: "api-gateway", target: "payment-service" },
      { id: "e2", source: "payment-service", target: "database" },
    ],
  },

  "app-2": {
    nodes: [
      {
        id: "event-api",
        type: "service",
        position: { x: 100, y: 150 },
        data: {
          label: "Event API",
          description: "Receives analytics events.",
          status: "Healthy",
          cpuLimit: 50,
        },
      },
      {
        id: "stream-worker",
        type: "service",
        position: { x: 380, y: 100 },
        data: {
          label: "Stream Worker",
          description: "Processes events in real time.",
          status: "Healthy",
          cpuLimit: 70,
        },
      },
      {
        id: "warehouse",
        type: "service",
        position: { x: 380, y: 280 },
        data: {
          label: "Data Warehouse",
          description: "Stores analytics data.",
          status: "Down",
          cpuLimit: 30,
        },
      },
    ],
    edges: [
      { id: "e1", source: "event-api", target: "stream-worker" },
      { id: "e2", source: "stream-worker", target: "warehouse" },
    ],
  },

  "app-3": {
    nodes: [
      {
        id: "ticket-api",
        type: "service",
        position: { x: 100, y: 140 },
        data: {
          label: "Ticket API",
          description: "Creates support tickets.",
          status: "Healthy",
          cpuLimit: 55,
        },
      },
      {
        id: "ai-router",
        type: "service",
        position: { x: 400, y: 90 },
        data: {
          label: "AI Router",
          description: "Classifies support tickets.",
          status: "Degraded",
          cpuLimit: 82,
        },
      },
      {
        id: "agent-queue",
        type: "service",
        position: { x: 400, y: 270 },
        data: {
          label: "Agent Queue",
          description: "Assigns tickets to support agents.",
          status: "Healthy",
          cpuLimit: 40,
        },
      },
    ],
    edges: [
      { id: "e1", source: "ticket-api", target: "ai-router" },
      { id: "e2", source: "ai-router", target: "agent-queue" },
    ],
  },
};