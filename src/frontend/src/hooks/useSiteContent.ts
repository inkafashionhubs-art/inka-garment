import type { SiteContent, UpdateSiteContentInput } from "@/backend";
import { UserRole } from "@/backend";
import { createBackendActor } from "@/lib/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

function useBackendActor() {
  return useActor(createBackendActor);
}

export function useSiteContent() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<SiteContent | null>({
    queryKey: ["siteContent"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getSiteContent();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30_000, // keep cached data fresh for 30s — prevents flicker on navigation
  });
}

export function useUpdateSiteContent() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (input: UpdateSiteContentInput): Promise<void> => {
      if (!actor) throw new Error("Actor not available");
      return actor.updateSiteContent(input);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["siteContent"] });
    },
  });
}

/**
 * Checks if the current caller is admin.
 * If not, automatically calls claimAdminIfNone() on their behalf (safe — only
 * succeeds if no admin has been assigned yet). Then re-checks admin status.
 * Returns { isAdmin: boolean, isLoading: boolean }.
 */
export function useIsAdmin() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      const alreadyAdmin = await actor.isCallerAdmin();
      if (alreadyAdmin) return true;
      // Attempt to claim admin if no admin has been assigned yet.
      // This is safe: the backend ignores the call when an admin already exists.
      await actor.claimAdminIfNone();
      // Re-check after the claim attempt.
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
    // Don't cache stale results — always re-verify on mount.
    staleTime: 0,
  });
}

export { UserRole };
