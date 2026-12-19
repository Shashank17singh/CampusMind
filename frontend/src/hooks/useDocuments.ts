import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { api } from "../api/client";
import type { DocumentRecord, Page } from "../api/types";

export function useDocuments(scope: "all" | "mine") {
  const queryClient = useQueryClient();
  const documents = useQuery({
    queryKey: ["documents", scope],
    queryFn: async () => {
      const params = scope === "mine" ? { mine: true, limit: 100 } : { limit: 100 };
      const response = await api.get<Page<DocumentRecord>>("/documents", { params });
      return response.data;
    },
  });
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["documents"] });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/documents/${id}`),
    onSettled: refresh,
  });
  const reingest = useMutation({
    mutationFn: (id: string) => api.post(`/documents/${id}/reingest`),
    onSettled: refresh,
  });

  return { documents, remove, reingest };
}
