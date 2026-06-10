import { useQuery } from "@tanstack/react-query";
import { getAppGraph } from "../mocks/api";

export const useGraph = (appId: string) => {
  return useQuery({
    queryKey: ["apps", appId, "graph"],
    queryFn: () => getAppGraph(appId),
    enabled: Boolean(appId),
  });
};