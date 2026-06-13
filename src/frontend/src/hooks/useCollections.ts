import type {
  Collection,
  CollectionId,
  CollectionInput,
  CollectionUpdate,
} from "@/backend";
import { createBackendActor } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createBackendActor);
}

export function useCollections() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Collection[]>({
    queryKey: ["collections"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCollections();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCollection(id: bigint) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Collection | null>({
    queryKey: ["collection", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCollection(id);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCollection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: CollectionInput): Promise<CollectionId> => {
      if (!actor) throw new Error("Actor not available");
      return actor.addCollection(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
}

export function useUpdateCollection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input,
    }: {
      id: CollectionId;
      input: CollectionUpdate;
    }): Promise<boolean> => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCollection(id, input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
      queryClient.invalidateQueries({
        queryKey: ["collection", variables.id.toString()],
      });
    },
  });
}

export function useDeleteCollection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: CollectionId): Promise<boolean> => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteCollection(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    },
  });
}
