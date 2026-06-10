import { apps, graphs } from "./data";
import type { AppGraph, AppItem } from "../types/graph";
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

let shouldFail = false;

export const toggleMockError = () => {
  shouldFail = !shouldFail;
  return shouldFail;
};

export const getMockErrorState = () => shouldFail;

export const getApps = async (): Promise<AppItem[]> => {
  await delay(600);

  if (shouldFail) {
    throw new Error("Failed to fetch apps.");
  }

  return apps;
};

export const getAppGraph = async (appId: string): Promise<AppGraph> => {
  await delay(700);

  if (shouldFail) {
    throw new Error("Failed to fetch app graph.");
  }

  const graph = graphs[appId];

  if (!graph) {
    throw new Error("App graph not found.");
  }

  return graph;
};