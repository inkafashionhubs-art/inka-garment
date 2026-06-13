import type { Faq, FaqInput } from "@/backend";
import { createBackendActor } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

type FaqId = bigint;

function useBackendActor() {
  return useActor(createBackendActor);
}

export function useFaqs() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Faq[]>({
    queryKey: ["faqs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listFaqs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddFaq() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: FaqInput): Promise<FaqId> => {
      if (!actor) throw new Error("Actor not available");
      return actor.addFaq(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
}

export function useUpdateFaq() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: FaqId;
      input: FaqInput;
    }): Promise<boolean> => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateFaq(id, input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
}

export function useDeleteFaq() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: FaqId): Promise<boolean> => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteFaq(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
}

export function useReorderFaq() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      newOrder,
    }: {
      id: FaqId;
      newOrder: bigint;
    }): Promise<boolean> => {
      if (!actor) throw new Error("Actor not available");
      return actor.reorderFaq(id, newOrder);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["faqs"] });
    },
  });
}
