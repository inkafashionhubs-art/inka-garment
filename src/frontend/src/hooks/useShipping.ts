import type { ShippingContent, UpdateShippingInput } from "@/backend";
import { createBackendActor } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createBackendActor);
}

export function useShipping() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<ShippingContent>({
    queryKey: ["shipping"],
    queryFn: async () => {
      if (!actor) return { content: "" };
      return actor.getShipping();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateShipping() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: UpdateShippingInput): Promise<void> => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateShipping(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipping"] });
    },
  });
}
