import { ExternalBlob, createActor } from "@/backend";

/**
 * Wraps the platform-injected _downloadFile to handle '!caf!url:' blobs.
 * The backend seeds product images as UTF-8 bytes encoding '!caf!url:<url>'.
 * The default _downloadFile only handles '!caf!sha256:' blobs and will throw
 * on any other format. We short-circuit here before calling _downloadFile so
 * URL-backed images resolve directly without hitting the storage service.
 */
function wrapDownloadFile(
  platformDownloadFile: (bytes: Uint8Array) => Promise<ExternalBlob>
): (bytes: Uint8Array) => Promise<ExternalBlob> {
  return async (bytes: Uint8Array): Promise<ExternalBlob> => {
    try {
      const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      const URL_PREFIX = "!caf!url:";
      if (text.startsWith(URL_PREFIX)) {
        return ExternalBlob.fromURL(text.slice(URL_PREFIX.length));
      }
    } catch (_) {
      // Not valid UTF-8 — fall through to the platform's download path
    }
    return platformDownloadFile(bytes);
  };
}

type CreateActorParams = Parameters<typeof createActor>;

export function createBackendActor(
  canisterId: CreateActorParams[0],
  uploadFile: CreateActorParams[1],
  downloadFile: CreateActorParams[2],
  options?: CreateActorParams[3]
) {
  return createActor(
    canisterId,
    uploadFile,
    wrapDownloadFile(downloadFile),
    options ?? {}
  );
}
