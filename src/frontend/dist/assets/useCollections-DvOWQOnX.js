import { o as useQuery, k as useQueryClient, p as useMutation, e as useActor, g as createBackendActor } from "./index-C1gu3GZP.js";
function useBackendActor() {
  return useActor(createBackendActor);
}
function useCollections() {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["collections"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listCollections();
    },
    enabled: !!actor && !isFetching
  });
}
function useCollection(id) {
  const { actor, isFetching } = useBackendActor();
  return useQuery({
    queryKey: ["collection", id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCollection(id);
    },
    enabled: !!actor && !isFetching
  });
}
function useAddCollection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addCollection(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    }
  });
}
function useUpdateCollection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      id,
      input
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateCollection(id, input);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
      queryClient.invalidateQueries({
        queryKey: ["collection", variables.id.toString()]
      });
    }
  });
}
function useDeleteCollection() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id) => {
      if (!actor) throw new Error("Actor not available");
      return actor.deleteCollection(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["collections"] });
    }
  });
}
export {
  useAddCollection as a,
  useUpdateCollection as b,
  useDeleteCollection as c,
  useCollection as d,
  useCollections as u
};
